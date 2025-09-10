import { z } from "zod";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBlogStore } from "@/stores/blogStore";
import { useState } from "react";
import { useUserStore } from "@/stores/userStore";

const schema = z.object({
  title: z.string().nonempty(),
  author: z.string().nonempty(),
  content: z.string().nonempty().max(1200),
});

type BlogFormType = z.infer<typeof schema>;

export default function AddBlogModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [charCount, setCharCount] = useState(0);
  const addBlog = useBlogStore().addBlog;
  const addBlogToUserBlogs = useUserStore().addBlogToUserBlogs;
  const defaultUserName = useUserStore((state) => state.user.name);

  const { register, handleSubmit, reset } = useForm<BlogFormType>({
    defaultValues: {
      author: defaultUserName,
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<BlogFormType> = (data) => {
    const blog = addBlog(data);
    addBlogToUserBlogs(blog.id);
    setOpen(false);
    reset();
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Blog Post</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Create a new blog post
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-4">
            <Input {...register("title")} placeholder="Title" />
            <Input {...register("author")} placeholder="Author" />
          </div>
          <Textarea
            {...register("content")}
            rows={24}
            className="h-48 resize-none break-all overflow-y-auto"
            placeholder="Your blog content goes here..."
            onChange={(e) => setCharCount(e.target.value.length)}
          />
          <div className="text-xs text-muted-foreground flex justify-end">
            {charCount}/1200
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant={"ghost"}>Cancel</Button>
            </DialogClose>
            <Button>Publish</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
