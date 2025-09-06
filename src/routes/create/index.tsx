import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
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
import MarkdownComponent from "@/components/Markdown";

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
      <div className="flex flex-col sm:flex-row">
        <span className="font-semibold text-lg w-64">Title</span>
        <Input {...register("title")} />
      </div>
      <div className="flex flex-1 flex-col sm:flex-row">
        <span className="font-semibold text-lg w-64">Content</span>
        <div className="relative  h-full w-full">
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
              "absolute inset-0 resize-none h-full break-all pr-12 overflow-y-auto",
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
            <div className=" px-3 py-2 pr-12  text-sm h-full break-all">
              <MarkdownComponent>{text}</MarkdownComponent>
            </div>
          )}

          {/* SIDE UTIL BAR */}
          <div className="flex flex-col gap-4 items-center absolute top-2 right-2">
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
      </div>
      <div className="flex">
        <div className="w-64 hidden sm:block" />
        <div className="w-full">
          <Button type="submit" className="w-full cursor-pointer">
            POST
          </Button>
        </div>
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
        <div className="absolute top-0 right-0">
          <Card className="w-64 sm:w-96 relative z-10 h-96 overflow-auto">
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
        </div>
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
      className="rounded overflow-hidden cursor-pointer"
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
