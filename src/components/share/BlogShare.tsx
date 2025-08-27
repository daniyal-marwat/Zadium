import { cn } from "@/lib/utils";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import { Share2 } from "lucide-react";
import { useState } from "react";

export default function BlogShare({
  shares,
  shared = false,
  blogId,
}: {
  shares: number;
  shared?: boolean;
  blogId: string;
}) {
  const [isShared, setIsShared] = useState(shared);
  const addBlogToShared = useUserStore((state) => state.addBlogToShared);
  const deleteBlogFromShared = useUserStore(
    (state) => state.deleteBlogFromShared
  );
  const incrementShare = useBlogStore((state) => state.incrementShare);
  const decrementShare = useBlogStore((state) => state.decrementShare);

  function handleToggleShare() {
    if (isShared) {
      deleteBlogFromShared(blogId);
      decrementShare(blogId);
    } else {
      addBlogToShared(blogId);
      incrementShare(blogId);
    }
  }

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isShared ? "text-blue-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsShared(!isShared);
        handleToggleShare();
      }}
    >
      <Share2 size={16} />
      <span>{shares}</span>
    </div>
  );
}
