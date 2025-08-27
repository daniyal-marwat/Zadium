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

const Blog = memo(function Blog(blog: BlogType) {
  const isMobile = useIsMobile();
  const isLiked = useUserStore((state) => state.user.likedBlogs.has(blog.id));
  const isShared = useUserStore((state) => state.user.sharedBlogs.has(blog.id));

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
            <BlogLike likes={blog.likes} liked={isLiked} blogId={blog.id} />
            <BlogShare
              shares={blog.shares}
              shared={isShared}
              blogId={blog.id}
            />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
});

export default Blog;
