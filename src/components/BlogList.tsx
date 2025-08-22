import { useBlogStore } from "@/stores/blogStore";
import Blog from "./Blog";

export default function BlogList() {
  const blogs = useBlogStore((state) => state.blogs);
  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      {blogs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No blogs yet. Create your first blog post!
          </p>
        </div>
      ) : (
        <div className="flex gap-6 flex-col">
          {blogs.map((blog) => (
            <Blog key={blog.id} {...blog} />
          ))}
        </div>
      )}
    </div>
  );
}
