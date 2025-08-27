import { cn } from "@/lib/utils";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function BlogLike({
  likes,
  liked = false,
  blogId,
}: {
  likes: number;
  liked?: boolean;
  blogId: string;
}) {
  const [isLiked, setIsLiked] = useState(liked);
  const addBlogToLiked = useUserStore((state) => state.addBlogToLiked);
  const deleteBlogFromLiked = useUserStore(
    (state) => state.deleteBlogFromLiked
  );
  const incrementLike = useBlogStore((state) => state.incrementLike);
  const decrementLike = useBlogStore((state) => state.decrementLike);

  function handleToggleLike() {
    if (isLiked) {
      deleteBlogFromLiked(blogId);
      decrementLike(blogId);
    } else {
      addBlogToLiked(blogId);
      incrementLike(blogId);
    }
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
