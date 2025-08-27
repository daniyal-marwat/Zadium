import { cn } from "@/lib/utils";
import { useBlogCommentStore } from "@/stores/blogCommentStore";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function CommentLike({
  likes,
  liked = false,
  blogId,
  commentId,
}: {
  likes: number;
  liked?: boolean;
  blogId: string;
  commentId: string;
}) {
  const [isLiked, setIsLiked] = useState(liked);
  const toggleCommentLike = useBlogCommentStore((state) => state.toggleLike);

  function handleToggleLike() {
    toggleCommentLike(blogId, commentId);
  }

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isLiked ? "text-red-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsLiked(!isLiked);
        handleToggleLike();
      }}
    >
      <Heart size={16} />
      <span>{likes}</span>
    </div>
  );
}
