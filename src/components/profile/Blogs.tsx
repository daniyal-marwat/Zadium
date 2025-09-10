import { cn } from "@/lib/utils";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import type { Blog as BlogType } from "@/types/blog";
import { useState } from "react";
import Blog from "@/components/Blog";

export default function ProfileBlogs() {
  const [activeBlogs, setActiveBlogs] = useState<"user" | "shared">("user");
  return (
    <div>
      <div className="flex">
        <div
          className={cn(
            "font-bold w-full text-center cursor-pointer pb-4",
            activeBlogs === "user" && "border-b-2"
          )}
          onClick={() => setActiveBlogs("user")}
        >
          My Blogs
        </div>
        <div
          className={cn(
            "font-bold w-full text-center cursor-pointer pb-4",
            activeBlogs === "shared" && "border-b-2"
          )}
          onClick={() => setActiveBlogs("shared")}
        >
          Shared Blogs
        </div>
      </div>
      <div className="my-4">
        {activeBlogs === "user" && <UserBlogs />}
        {activeBlogs === "shared" && <SharedBlogs />}
      </div>
    </div>
  );
}

function UserBlogs() {
  const userUploadedBlogs: BlogType[] = [];
  useUserStore((state) => state.user.userBlogs).forEach((blogId) => {
    userUploadedBlogs.push(useBlogStore.getState().findBlog(blogId));
  });

  if (userUploadedBlogs.length === 0) return <NoBlogFound />;

  return (
    <div className="space-y-4">
      {userUploadedBlogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  );
}
function SharedBlogs() {
  const userSharedBlogs: BlogType[] = [];
  useUserStore((state) => state.user.sharedBlogs).forEach((blogId) => {
    userSharedBlogs.push(useBlogStore.getState().findBlog(blogId));
  });

  if (userSharedBlogs.length === 0) return <NoBlogFound />;

  return (
    <div className="space-y-4">
      {userSharedBlogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

function NoBlogFound() {
  return (
    <div className="text-center text-muted-foreground my-8">No blogs found</div>
  );
}
