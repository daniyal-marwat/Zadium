import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import TextEditBar from "@/components/create/TextEditorBar";
import useProfileForm from "@/hooks/useProfileForm";
import MarkdownComponent from "@/components/Markdown";
import Preview from "@/components/create/Preview";
import AddImage from "@/components/create/AddImage";
import { TextEditorProvider } from "@/context/TextEditorProvider";
import { useTextEditor } from "@/context/useTextEditor";

export const Route = createFileRoute("/create")({
  component: () => (
    <TextEditorProvider>
      <RouteComponent />
    </TextEditorProvider>
  ),
});

function RouteComponent() {
  const { text, setText, showMarkDown, selectStartRef, selectEndRef } =
    useTextEditor();

  const [showTextEditBar, setShowTextEditBar] = useState(false);
  const [textEditorCoords, setTextEditorCoords] = useState({ x: 0, y: 0 });
  const { register, handleSubmit, setValue } = useProfileForm();

  // when we set image or make our text bold we chaneg textState so to make the form aware of the changes we use useeffect
  useEffect(() => {
    setValue("content", text);
  }, [setValue, text]);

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
            <Preview />
            <AddImage />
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
