import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import { Bold, Code, Eye, Italic } from "lucide-react";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { useForm, type SubmitHandler } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import { toast } from "sonner";

export const Route = createFileRoute("/create")({
  component: RouteComponent,
});

const schema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
});

type BlogFormType = z.infer<typeof schema>;

function RouteComponent() {
  const [text, setText] = useState("");
  const [showMarkDown, setShowMarkDown] = useState(false);
  const [showTextEditBar, setShowTextEditBar] = useState(false);
  const [textEditorCoords, setTextEditorCoords] = useState({ x: 0, y: 0 });
  const selectStartRef = useRef(0);
  const selectEndRef = useRef(0);
  const navigate = useNavigate();

  const addBlog = useBlogStore().addBlog;
  const addBlogToUserBlogs = useUserStore().addBlogToUserBlogs;

  const { register, handleSubmit } = useForm<BlogFormType>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<BlogFormType> = (data) => {
    const blog = addBlog(data);
    addBlogToUserBlogs(blog.id);
    toast.success("Blog created successfully", {
      position: "top-right",
    });
    navigate({ to: "/" });
  };

  useEffect(() => {
    const handleMouseUp = () => setShowMarkDown(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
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
        <div className="relative h-full">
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
              " resize-none h-full break-all pr-8",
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

function TextEditBar({
  text,
  setText,
  selectStart,
  selectEnd,
}: {
  text: string;
  setText: (text: string) => void;
  selectStart: number;
  selectEnd: number;
}) {
  const [format, setFormat] = useState<string[]>([]);
  const [selectedText, setSelectedText] = useState(
    text.slice(selectStart, selectEnd)
  );

  const [beforeText] = useState(text.slice(0, selectStart));
  const [afterText] = useState(text.slice(selectEnd));

  useEffect(() => {
    if (isBold(selectedText)) setFormat((prev) => [...prev, "bold"]);
    if (isItalic(selectedText)) setFormat((prev) => [...prev, "italic"]);
    if (isCode(selectedText)) setFormat((prev) => [...prev, "code"]);
  }, [selectedText]);

  function handleBold() {
    const boldText = makeBold(selectedText);
    setText(`${beforeText}${boldText}${afterText}`);
    setSelectedText(boldText);
  }

  function handleItalic() {
    const italicText = makeItalic(selectedText);
    setText(`${beforeText}${italicText}${afterText}`);
    setSelectedText(italicText);
  }

  function handleCode() {
    const codeText = makeCode(selectedText);
    setText(`${beforeText}${codeText}${afterText}`);
    setSelectedText(codeText);
  }

  return (
    <ToggleGroup
      variant="outline"
      type="multiple"
      className="bg-background"
      value={format}
      onValueChange={setFormat}
    >
      <ToggleGroupItem
        value="bold"
        aria-label="Toggle bold"
        onClick={handleBold}
      >
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="italic"
        aria-label="Toggle italic"
        onClick={handleItalic}
      >
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="code"
        aria-label="Toggle code"
        onClick={handleCode}
      >
        <Code className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

function makeBold(text: string) {
  return `**${text.trim()}**`;
}
function isBold(text: string) {
  return text.startsWith("**") && text.endsWith("**");
}

function makeItalic(text: string) {
  return `*${text.trim()}*`;
}

function isItalic(text: string) {
  return (
    (text.startsWith("*") && text.endsWith("*") && !text.startsWith("**")) ||
    (text.startsWith("_") && text.endsWith("_") && !text.startsWith("__"))
  );
}

function makeCode(text: string) {
  return `\`${text.trim()}\``;
}

function isCode(text: string) {
  return text.startsWith("`") && text.endsWith("`");
}
