import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Eye, EyeOff } from "lucide-react";
import { useTextEditor } from "../__context";

export default function Preview() {
  const { showMarkDown, setShowMarkDown } = useTextEditor();

  return (
    <Tooltip>
      <TooltipContent>Preview</TooltipContent>
      <TooltipTrigger
        asChild
        onClick={() => {
          setShowMarkDown((prev) => !prev);
        }}
      >
        <Button type="button" variant={"ghost"}>
          {showMarkDown ? <EyeOff /> : <Eye />}
        </Button>
      </TooltipTrigger>
    </Tooltip>
  );
}
