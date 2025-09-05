import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import { Eye, EyeOff, Loader, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import TextEditBar from "./__components/TextEditorBar";
import useProfileForm from "./__hooks/useProfileForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useQuery } from "@tanstack/react-query";
import unsplash from "@/lib/unsplash";

export const Route = createFileRoute("/create/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [text, setText] = useState("");
  const [showMarkDown, setShowMarkDown] = useState(false);
  const [showTextEditBar, setShowTextEditBar] = useState(false);
  const [textEditorCoords, setTextEditorCoords] = useState({ x: 0, y: 0 });
  const selectStartRef = useRef(0);
  const selectEndRef = useRef(0);
  const { register, handleSubmit } = useProfileForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:max-w-7xl w-full mx-auto flex flex-col gap-8 h-full py-4"
    >
      <div className="flex flex-col gap-2 sm:gap-0 sm:grid sm:grid-cols-[1fr_6fr_50px] ">
        <span className="font-semibold text-lg">Title</span>
        <Input {...register("title")} />
        {/* just to make layout OK */}
        <div></div>
      </div>
      <div className="flex flex-col sm:grid sm:gap-0 sm:grid-cols-[1fr_6fr_50px] flex-1 gap-2">
        <span className="font-semibold text-lg">Content</span>

        <div className="relative  h-full">
          <Textarea
            {...register("content")}
            onSelect={(e: React.MouseEvent<HTMLTextAreaElement>) => {
              const { selectionStart, selectionEnd } = e.currentTarget;
              selectStartRef.current = selectionStart;
              selectEndRef.current = selectionEnd;

              if (selectionStart !== selectionEnd) {
                setShowTextEditBar(true);
                setTextEditorCoords({
                  x: e.nativeEvent.offsetX,
                  y: e.nativeEvent.offsetY - 50,
                });
              } else {
                setShowTextEditBar(false);
              }
            }}
            className={cn(
              "absolute inset-0 resize-none h-full break-all pr-8 overflow-y-auto",
              showMarkDown && "text-transparent"
            )}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          {showTextEditBar && (
            <div
              className="absolute z-10"
              style={{ left: textEditorCoords.x, top: textEditorCoords.y }}
            >
              <TextEditBar
                text={text}
                setText={setText}
                selectStart={selectStartRef.current}
                selectEnd={selectEndRef.current}
              />
            </div>
          )}

          {showMarkDown && (
            <div className=" px-3 py-2  text-sm h-full break-all">
              <Markdown
                remarkPlugins={[remarkBreaks]}
                rehypePlugins={[rehypeRaw]}
              >
                {text}
              </Markdown>
            </div>
          )}
        </div>
        {/* SIDE UTIL BAR */}
        <div className="flex flex-col gap-4 items-center">
          <Preview
            showMarkDown={showMarkDown}
            setShowMarkDown={setShowMarkDown}
          />
          <AddImage
            text={text}
            setText={setText}
            selectStartRef={selectStartRef}
            selectEndRef={selectEndRef}
          />
        </div>
        {/* {"************8"} */}
      </div>
      <div className="flex items-center justify-end sm:grid sm:grid-cols-[1fr_6fr_50px] h-fit">
        <div></div>
        <Button type="submit" className="w-full cursor-pointer">
          POST
        </Button>
        <div></div>
      </div>
    </form>
  );
}

function AddImage({
  text,
  setText,
  selectStartRef,
  selectEndRef,
}: {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  selectStartRef: React.RefObject<number>;
  selectEndRef: React.RefObject<number>;
}) {
  const [showModal, setShowModal] = useState(false);
  const [query, setQuery] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["blog-images", query],
    queryFn: async () => {
      const res = await unsplash.search.getPhotos({
        query,
      });
      return res.response?.results || [];
    },
    enabled: false,
  });

  function handleImageSelect(url: string) {
    const before = text.slice(0, selectStartRef.current);
    const after = text.slice(selectEndRef.current);
    const newText = `${before}![image](${url})${after}`;
    setText(newText);
    setShowModal(false);
    setQuery("");
  }
  return (
    <>
      {!showModal && (
        <Tooltip>
          <TooltipContent>Add image</TooltipContent>
          <TooltipTrigger asChild>
            <Button
              variant={"ghost"}
              onClick={() => setShowModal((prev) => !prev)}
            >
              <Plus />
            </Button>
          </TooltipTrigger>
        </Tooltip>
      )}
      {showModal && (
        <Card className="w-96 relative z-10 h-96 -translate-x-1/2 overflow-auto">
          <CardHeader>
            <CardTitle>Add image</CardTitle>
            <Button
              onClick={() => setShowModal(false)}
              variant={"ghost"}
              className="absolute right-2 top-2"
            >
              <X />
            </Button>
          </CardHeader>
          <CardContent>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault(); // stop form submission
                  if (query.trim()) refetch();
                }
              }}
              placeholder="Search for image"
            />
            {isLoading && (
              <div className="my-4 flex justify-center">
                <Loader className="animate-spin" />
              </div>
            )}
            {data && (
              <div className="flex flex-wrap gap-2 my-4">
                {data.map((image) => (
                  <ImageBox
                    key={image.id}
                    smallUrl={image.urls.small}
                    rawUrl={image.urls.raw}
                    setSelectImageUrl={handleImageSelect}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
}

function ImageBox({
  smallUrl,
  rawUrl,
  setSelectImageUrl,
}: {
  smallUrl: string;
  rawUrl: string;
  setSelectImageUrl?: (url: string) => void;
}) {
  return (
    <div
      className="rounded overflow-hidden bg-amber-800 cursor-pointer"
      onClick={() => setSelectImageUrl && setSelectImageUrl(rawUrl)}
    >
      <img
        src={smallUrl}
        alt="Uploaded"
        className="object-cover object-fit w-full h-full"
      />
    </div>
  );
}

function Preview({
  showMarkDown,
  setShowMarkDown,
}: {
  showMarkDown: boolean;
  setShowMarkDown: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <Tooltip>
      <TooltipContent>Preview</TooltipContent>
      <TooltipTrigger
        asChild
        onClick={() => {
          setShowMarkDown((prev) => !prev);
        }}
      >
        <Button type="button" variant={"ghost"}>
          {showMarkDown ? <EyeOff /> : <Eye />}
        </Button>
      </TooltipTrigger>
    </Tooltip>
  );
}
