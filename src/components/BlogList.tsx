import { useBlogStore } from "@/stores/blogStore";
import Blog from "./Blog";

export default function BlogList() {
  const blogsObj = useBlogStore((state) => state.blogs);
  const blogsOrder = useBlogStore((state) => state.blogsOrder);
  const blogs = [];

  for (const id of blogsOrder) {
    const blog = blogsObj[id];
    if (blog) {
      blogs.push(blog);
    }
  }

  return (
    <div className="space-y-6 overflow-y-auto">
      {blogs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No blogs yet. Create your first blog post!
          </p>
        </div>
      ) : (
        <div className="flex gap-6 flex-col">
          {blogs.map((blog) => (
            <Blog key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
