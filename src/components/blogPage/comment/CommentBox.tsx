import { useMemo } from "react";
import { useBlogCommentStore } from "@/stores/blogCommentStore";
import { buildTree } from "@/helpers/comments/comment";
import { Comment } from "./Comment";
import CommentTextBox from "./CommentTextBox";
import { useBlogStore } from "@/stores/blogStore";

export default function CommentBox({ blogId }: { blogId: string }) {
  const allComments = useBlogCommentStore((state) => state.comments);

  const comments = useMemo(
    () => buildTree(allComments[blogId] || [], blogId),
    [allComments, blogId]
  );

  const addComment = useBlogCommentStore((state) => state.addComment);
  const incrementCommentCount = useBlogStore(
    (state) => state.incrementComments
  );

  function handleSubmit(commentText: string) {
    addComment(blogId, commentText);
    incrementCommentCount(blogId);
  }
  return (
    <div>
      <CommentTextBox onSubmit={handleSubmit} />
      <div className="mt-12 flex flex-col gap-4">
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
