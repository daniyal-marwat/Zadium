import { cn } from "@/lib/utils";
import { useBlogStore } from "@/stores/blogStore";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function Like({
  id,
  likes,
  liked = false,
}: {
  id: string;
  likes: number;
  liked?: boolean;
}) {
  const [isLiked, setIsLiked] = useState(liked);
  const toggleLike = useBlogStore((state) => state.toggleLike);
  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isLiked ? "text-red-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsLiked(!isLiked);
        toggleLike(id);
      }}
    >
      <Heart size={16} />
      <span>{likes}</span>
    </div>
  );
}
