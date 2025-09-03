import CommentBox from "@/components/blogPage/comment/CommentBox";
import BlogLike from "@/components/like/BlogLike";
import BlogShare from "@/components/share/BlogShare";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import { createFileRoute } from "@tanstack/react-router";
import dayjs from "dayjs";
import { useEffect } from "react";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";

let interval: ReturnType<typeof setInterval> | null = null;
let seconds = 0;

export const Route = createFileRoute("/blog/$blogId")({
  component: RouteComponent,
  beforeLoad() {
    interval = setInterval(() => {
      seconds += 1;
    }, 1000);
  },
  loader(ctx) {
    return { blogId: ctx.params.blogId };
  },
  onLeave(ctx) {
    const updateViewedCategory = useUserStore.getState().updateViewedCategory;
    const blog = useBlogStore.getState().findBlog(ctx.params.blogId);

    updateViewedCategory(blog?.tags || [], seconds);

    if (interval) {
      clearInterval(interval);
      interval = null;
      seconds = 0;
    }
  },
});

function RouteComponent() {
  const { blogId } = Route.useLoaderData();
  const blog = useBlogStore((state) => state.findBlog(blogId));
  const user = useUserStore((state) => state.user);

  const isLiked = user.likedBlogs.has(blogId);
  const isShared = user.sharedBlogs.has(blogId);

  useEffect(() => {
    let timeOut: ReturnType<typeof setTimeout> | null = null;
    const addBlogToReaded = useUserStore.getState().addBlogToReaded;
    if (blog) {
      timeOut = setTimeout(() => {
        addBlogToReaded(blog.id);
      }, 5000);
    }
    return () => {
      if (timeOut) clearTimeout(timeOut);
    };
  });

  if (!blog) {
    return (
      <div className="text-center text-lg text-muted-foreground py-16">
        Blog not found
      </div>
    );
  }

  return (
    <div className="py-4 sm:p-8">
      <h1 className="font-black text-4xl sm:text-6xl max-w-5xl mb-8 ">
        {blog.title}
      </h1>
      <div className="flex items-center mb-12 gap-16">
        <p className="text-muted-foreground ">
          By <span className="font-semibold">{blog.author}</span> on{" "}
          <span className="font-semibold">
            {dayjs(blog.createdAt).format("D MMM")}
          </span>
        </p>
        <div className="flex gap-4">
          <BlogLike likes={blog.likes} liked={isLiked} blogId={blog.id} />
          <BlogShare shares={blog.shares} shared={isShared} blogId={blog.id} />
        </div>
      </div>
      <div className="text-2xl min-h-[200px] sm:font-light max-w-6xl">
        <Markdown remarkPlugins={[remarkBreaks]} rehypePlugins={[rehypeRaw]}>
          {blog.content}
        </Markdown>
      </div>

      <div className="mt-18 max-w-4xl w-full">
        <CommentBox blogId={blog.id} />
      </div>
    </div>
  );
}
