import type { Blog as BlogType } from "@/types/blog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import dayjs from "dayjs";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link } from "@tanstack/react-router";
import { memo } from "react";
import BlogLike from "./like/BlogLike";
import BlogShare from "./share/BlogShare";
import { useUserStore } from "@/stores/userStore";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";

interface BlogProps {
  blog: BlogType;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Blog = memo(function Blog({ blog, className, size = "lg" }: BlogProps) {
  const isMobile = useIsMobile();
  const isLiked = useUserStore((state) => state.user.likedBlogs.has(blog.id));
  const isShared = useUserStore((state) => state.user.sharedBlogs.has(blog.id));

  return (
    <Card className={cn("", className)}>
      <Link
        to={`/blog/$blogId`}
        params={{
          blogId: blog.id,
        }}
      >
        <CardHeader>
          <CardTitle
            className={cn("text-4xl", {
              "text-3xl": size === "md",
              "text-2xl": size === "sm",
            })}
          >
            {blog.title}
          </CardTitle>
          <CardDescription>
            <div className="flex gap-4">
              <p>{blog.author}</p>
              <p>{dayjs(blog.createdAt).format("D MMM")}</p>
            </div>
          </CardDescription>
        </CardHeader>
      </Link>

      <CardContent
        className={cn("text-lg", {
          "text-xl": size === "md",
          "text-base": size === "sm",
        })}
      >
        <Markdown remarkPlugins={[remarkBreaks]} rehypePlugins={[rehypeRaw]}>
          {blog.content.length > 500
            ? isMobile
              ? blog.content.slice(0, size === "sm" ? 100 : 150)
              : blog.content.slice(
                  0,
                  size === "sm" ? 100 : size === "md" ? 300 : 500
                ) + "..."
            : blog.content}
        </Markdown>
      </CardContent>
      <CardFooter>
        <div className="flex gap-4 sm:gap-8">
          <BlogLike likes={blog.likes} liked={isLiked} blogId={blog.id} />
          <BlogShare shares={blog.shares} shared={isShared} blogId={blog.id} />
        </div>
      </CardFooter>
    </Card>
  );
});

export default Blog;
