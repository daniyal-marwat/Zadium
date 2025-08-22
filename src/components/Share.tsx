import { cn } from "@/lib/utils";
import { useBlogStore } from "@/stores/blogStore";
import { Share2 } from "lucide-react";
import { useState } from "react";

export default function Share({
  id,
  shares,
  shared = false,
}: {
  id: string;
  shares: number;
  shared?: boolean;
}) {
  const [isShared, setIsShared] = useState(shared);
  const toggleShare = useBlogStore((state) => state.toggleShare);
  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isShared ? "text-blue-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsShared(!isShared);
        toggleShare(id);
      }}
    >
      <Share2 size={16} />
      <span>{shares}</span>
    </div>
  );
}
