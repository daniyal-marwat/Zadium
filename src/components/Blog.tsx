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
import Like from "./Like.";
import Share from "./Share";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link } from "@tanstack/react-router";
import { memo } from "react";
import { useBlogStore } from "@/stores/blogStore";

const Blog = memo(function Blog(blog: BlogType) {
  const isMobile = useIsMobile();
  const toggleLike = useBlogStore((state) => state.toggleLike);
  const toggleShare = useBlogStore((state) => state.toggleShare);

  function handleLikeClick() {
    toggleLike(blog.id);
  }

  function handleShareClick() {
    toggleShare(blog.id);
  }

  return (
    <Link
      to={`/blog/$blogId`}
      params={{
        blogId: blog.id,
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl">{blog.title}</CardTitle>
          <CardDescription>
            <div className="flex gap-4">
              <p>{blog.author}</p>
              <p>{dayjs(blog.createdAt).format("D MMM")}</p>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="text-lg">
          {blog.content.length > 500
            ? isMobile
              ? blog.content.slice(0, 150)
              : blog.content.slice(0, 500) + "..."
            : blog.content}
        </CardContent>
        <CardFooter>
          <div className="flex gap-4 sm:gap-8">
            <Like
              likes={blog.likes}
              liked={blog.liked}
              onClick={handleLikeClick}
            />
            <Share
              shares={blog.shares}
              shared={blog.shared}
              onClick={handleShareClick}
            />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
});

export default Blog;
