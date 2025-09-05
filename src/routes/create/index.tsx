import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import TextEditBar from "./__components/TextEditorBar";
import useProfileForm from "./__hooks/useProfileForm";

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
  const { register, onSubmit } = useProfileForm();

  useEffect(() => {
    const handleMouseUp = () => setShowMarkDown(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <form
      onSubmit={onSubmit}
      className="sm:max-w-7xl w-full mx-auto flex flex-col gap-8 h-full py-4"
    >
      <div className="flex flex-col gap-2 sm:gap-0 sm:grid sm:grid-cols-[1fr_6fr] ">
        <span className="font-semibold text-lg">Title</span>
        <Input {...register("title")} />
      </div>
      <div className="flex flex-col sm:grid sm:gap-0 sm:grid-cols-[1fr_6fr] flex-1 gap-2">
        <span className="font-semibold text-lg">Content</span>
        <div
          className="fixed z-100"
          style={{
            left: `${textEditorCoords.x}px`,
            top: `${textEditorCoords.y}px`,
          }}
        >
          {showTextEditBar && (
            <TextEditBar
              text={text}
              setText={setText}
              selectStart={selectStartRef.current}
              selectEnd={selectEndRef.current}
            />
          )}
        </div>
        <div className="relative max-h-full h-full">
          <Textarea
            {...register("content")}
            onSelect={(e: React.MouseEvent<HTMLTextAreaElement>) => {
              const { selectionStart, selectionEnd } = e.currentTarget;
              selectStartRef.current = selectionStart;
              selectEndRef.current = selectionEnd;
              if (selectionStart !== selectionEnd) {
                setShowTextEditBar(true);
                setTextEditorCoords({
                  x: e.nativeEvent.x,
                  y: e.nativeEvent.y - 50,
                });
              } else setShowTextEditBar(false);
            }}
            className={cn(
              " resize-none max-h-full h-full break-all pr-8",
              showMarkDown && "text-transparent"
            )}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Eye
            className="absolute right-2 top-2 cursor-pointer text-muted-foreground hover:text-foreground "
            onClick={() => setShowMarkDown(true)}
          />
          {showMarkDown && (
            <div className="absolute inset-0 px-3 py-2  text-sm h-full break-all pr-8">
              <Markdown
                remarkPlugins={[remarkBreaks]}
                rehypePlugins={[rehypeRaw]}
              >
                {text}
              </Markdown>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-end">
        <Button type="submit" className="w-full sm:w-[85%] cursor-pointer">
          POST
        </Button>
      </div>
    </form>
  );
}
