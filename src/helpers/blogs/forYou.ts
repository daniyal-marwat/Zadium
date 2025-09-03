import { getAllBlogs } from "@/helpers/blogs/blogs";
import { useBlogStore } from "@/stores/blogStore";
import { useUserStore } from "@/stores/userStore";
import type { Blog } from "@/types/blog";
import type { User } from "@/types/user";

export default function forYou({ limit = 3 } = {}) {
  const user = useUserStore.getState().user;
  const blogs = getAllBlogs();
  const findBlog = useBlogStore.getState().findBlog;

  const scores = blogs
    .map((blog) => ({
      id: blog.id,
      score: getScore(user, blog),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scores
    .map(({ id }) => findBlog(id)!)
    .filter((item) => item !== undefined);
}

function getScore(user: User, blog: Blog) {
  let score = 0;

  if (user.sharedBlogs.has(blog.id)) {
    score += 5;
  }

  if (user.likedBlogs.has(blog.id)) {
    score += 3;
  }

  for (const tag of blog.tags) {
    const timeSpend = user.viewedCategories[tag] || 0;

    if (timeSpend > 10) {
      score += 1;
    } else if (timeSpend > 20) {
      score += 2;
    }
  }

  const blogAgeDays =
    (Date.now() - new Date(blog.createdAt).getTime()) / (1000 * 60 * 60 * 24);
  if (blogAgeDays < 3) score += 2;

  return score;
}
