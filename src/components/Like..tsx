import { cn } from "@/lib/utils";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function Like({
  likes,
  liked = false,
  onClick,
}: {
  likes: number;
  liked?: boolean;
  onClick?: () => void;
}) {
  const [isLiked, setIsLiked] = useState(liked);
  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isLiked ? "text-red-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsLiked(!isLiked);
        onClick?.();
      }}
    >
      <Heart size={16} />
      <span>{likes}</span>
    </div>
  );
}
