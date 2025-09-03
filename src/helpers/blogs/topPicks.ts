import { getAllBlogs } from "@/helpers/blogs/blogs";

export function topPicks({ limit = 3 }: { limit?: number }) {
  const blogs = [...getAllBlogs()];
  blogs.sort(
    (a, b) =>
      b.likes * 1 +
      b.comments * 2 +
      b.shares * 3 -
      (a.likes * 1 + a.comments * 2 + a.shares * 3)
  );

  return blogs.slice(0, limit);
}
