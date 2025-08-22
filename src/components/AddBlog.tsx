import { useState } from "react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import AddBlogModal from "./AddBlogModal";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function AddBlog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant={"ghost"} onClick={() => setOpen(true)}>
            <Plus />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add Blog</p>
        </TooltipContent>
      </Tooltip>
      <AddBlogModal open={open} setOpen={setOpen} />
    </>
  );
}
