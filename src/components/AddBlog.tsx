import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useNavigate } from "@tanstack/react-router";

export default function AddBlog() {
  const navigate = useNavigate();

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild onClick={() => navigate({ to: "/create" })}>
          <Button variant={"ghost"}>
            <Plus />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add Blog</p>
        </TooltipContent>
      </Tooltip>
    </>
  );
}
