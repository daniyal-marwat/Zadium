import type { CommentWithReplies } from "@/types/blog";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import dayjs from "dayjs";
import { MessageCircle } from "lucide-react";
import { memo, useState } from "react";
import { useBlogCommentStore } from "@/stores/blogCommentStore";
import { Button } from "@/components/ui/button";
import CommentTextBox from "./CommentTextBox";
import { AnimatePresence, motion } from "motion/react";
import CommentLike from "@/components/like/CommentLike";

export const Comment = memo(function ({
  comment,
}: {
  comment: CommentWithReplies;
}) {
  const [openReplyTextBox, setOpenReplyTextBox] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const addReply = useBlogCommentStore((state) => state.addComment);

  function handleSubmitReply(commentText: string) {
    addReply(comment.blogId, commentText, comment.id);
    setOpenReplyTextBox(false);
  }

  return (
    <div className="w-full relative">
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between">
            <p>{comment.author}</p>
            <p>{dayjs(comment.createdAt).format("D MMM")}</p>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-between">
          <p>{comment.content}</p>
        </CardContent>
        <CardFooter className="flex gap-2 items-center">
          <CommentLike
            likes={comment.likes}
            liked={comment.liked}
            blogId={comment.blogId}
            commentId={comment.id}
          />
          <div
            className="cursor-pointer text-muted-foreground flex items-center gap-1"
            onClick={() => {
              if (comment.replies.length > 0) setShowReplies(!showReplies);
            }}
          >
            <MessageCircle size={16} />
            <span>{comment.replies.length}</span>
          </div>

          <Button
            onClick={() => setOpenReplyTextBox(!openReplyTextBox)}
            variant="link"
            className="text-sm text-muted-foreground"
          >
            Reply
          </Button>
        </CardFooter>
      </Card>

      <AnimatePresence>
        {openReplyTextBox && (
          <motion.div
            initial={{
              y: -20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -5,
              opacity: 0,
            }}
            className="  my-3 flex justify-end"
          >
            <div className="w-10/12 relative">
              <div className="absolute h-full left-[-5%] w-0.5 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
              <CommentTextBox onSubmit={handleSubmitReply} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex justify-end">
        {showReplies && comment.replies.length > 0 && (
          <motion.div layout className="w-10/12 mt-4 flex flex-col gap-4">
            {comment.replies.map((reply) => (
              <Comment key={reply.id} comment={reply} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
});
