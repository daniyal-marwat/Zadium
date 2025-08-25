import { useBlogStore } from "@/stores/blogStore";
import Fuse from "fuse.js";

export function search(
  query: string,
  options: { filter?: "title" | "author" } = {}
) {
  const { filter } = options;

  const fuseOption = {
    keys: filter ? [filter] : ["title", "author", "tags"],
    threshold: filter ? 0.3 : 0.6,
  };

  const blogs = useBlogStore.getState().blogs;
  const fuse = new Fuse(blogs, fuseOption);
  const results = fuse.search(query);

  return results.map((result) => result.item);
}
