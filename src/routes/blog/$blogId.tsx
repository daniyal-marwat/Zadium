import CommentBox from "@/components/blogPage/comment/CommentBox";
import Like from "@/components/Like.";
import Share from "@/components/Share";
import { useBlogStore } from "@/stores/blogStore";
import { createFileRoute } from "@tanstack/react-router";
import dayjs from "dayjs";

export const Route = createFileRoute("/blog/$blogId")({
  component: RouteComponent,
  loader(ctx) {
    return { blogId: ctx.params.blogId };
  },
});

function RouteComponent() {
  const { blogId } = Route.useLoaderData();
  const blog = useBlogStore((state) => state.findBlog(blogId));
  const toggleLike = useBlogStore((state) => state.toggleLike);
  const toggleShare = useBlogStore((state) => state.toggleShare);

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
          <Like
            likes={blog.likes}
            liked={blog.liked}
            onClick={() => toggleLike(blog.id)}
          />
          <Share
            shares={blog.shares}
            shared={blog.shared}
            onClick={() => toggleShare(blog.id)}
          />
        </div>
      </div>
      <div className="text-2xl leading-7 sm:text-3xl sm:font-light sm:leading-9 max-w-6xl">
        {blog.content}
      </div>

      <div className="mt-18 max-w-4xl w-full">
        <CommentBox blogId={blog.id} />
      </div>
    </div>
  );
}
