import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";

export default function MarkdownComponent({
  children,
  type = "normal",
}: {
  children: string;
  type?: "normal" | "homepage";
}) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      rehypePlugins={[rehypeRaw]}
      components={{
        img: ({ ...props }) => {
          return type === "normal" ? (
            <div className="my-4 rounded overflow-hidden">
              <img {...props} />
            </div>
          ) : null;
        },
      }}
    >
      {children}
    </Markdown>
  );
}
