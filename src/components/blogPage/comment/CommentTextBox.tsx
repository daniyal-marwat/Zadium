import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useState } from "react";

export default function CommentTextBox({
  onSubmit,
}: {
  onSubmit: (comment: string) => void;
}) {
  const [commentText, setCommentText] = useState("");
  const openTextArea = !!commentText;

  function handleSubmit() {
    if (!commentText.trim()) return;
    onSubmit(commentText);
    setCommentText("");
  }

  return (
    <motion.div
      variants={{
        open: {
          height: "8rem",
        },
        closed: {
          height: "3rem",
        },
      }}
      style={{
        height: openTextArea ? "8rem" : "3rem",
      }}
      initial={false}
      animate={openTextArea ? "open" : "closed"}
      className="relative"
    >
      <Textarea
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.ctrlKey) {
            handleSubmit();
          }
        }}
        placeholder="Add your thoughts"
        className={cn("resize-none overflow-auto h-full break-all font-medium")}
        onChange={(e) => setCommentText(e.target.value)}
        value={commentText}
      />
      <motion.div
        variants={{
          open: { opacity: 1 },
          closed: { opacity: 0 },
        }}
        className={cn("absolute right-4 bottom-4 ")}
      >
        <Button
          variant="secondary"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit();
          }}
          disabled={!commentText.trim()}
        >
          Submit
        </Button>
      </motion.div>
    </motion.div>
  );
}
