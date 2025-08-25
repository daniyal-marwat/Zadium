import { cn } from "@/lib/utils";
import { Share2 } from "lucide-react";
import { useState } from "react";

export default function Share({
  shares,
  shared = false,
  onClick,
}: {
  shares: number;
  shared?: boolean;
  onClick: () => void;
}) {
  const [isShared, setIsShared] = useState(shared);
  return (
    <div
      className={cn(
        "flex items-center gap-1 text-sm cursor-pointer",
        isShared ? "text-blue-500" : "text-muted-foreground"
      )}
      onClick={(e) => {
        e.preventDefault();
        setIsShared(!isShared);
        onClick();
      }}
    >
      <Share2 size={16} />
      <span>{shares}</span>
    </div>
  );
}
