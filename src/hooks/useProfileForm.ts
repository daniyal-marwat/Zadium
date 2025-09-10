import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import { useNavigate } from "@tanstack/react-router";

const schema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
});

type BlogFormType = z.infer<typeof schema>;

export default function useProfileForm() {
  const navigate = useNavigate();

  const addBlog = useBlogStore().addBlog;
  const addBlogToUserBlogs = useUserStore().addBlogToUserBlogs;
  const { register, handleSubmit, setValue } = useForm<BlogFormType>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<BlogFormType> = (data) => {
    const blog = addBlog(data);
    addBlogToUserBlogs(blog.id);
    toast.success("Blog created successfully", {
      position: "top-right",
    });
    navigate({ to: "/" });
  };

  return { register, handleSubmit: handleSubmit(onSubmit), setValue };
}
