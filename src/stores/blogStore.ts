import type { Blog } from "@/types/blog";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { blogs } from "@/data/blogs";

interface BlogStore {
  blogs: Blog[];
  addBlog: (blog: Pick<Blog, "title" | "author" | "content">) => void;
  removeBlog: (id: string) => void;
  findBlog: (id: string) => Blog | undefined;
  toggleLike: (id: string) => void;
  toggleShare: (id: string) => void;
  search: (
    query: string,
    { filter }: { filter?: "title" | "author" }
  ) => Blog[];
}

export const useBlogStore = create<BlogStore>()(
  devtools(
    persist(
      (set, get) => ({
        blogs: blogs,
        addBlog: ({ title, author, content }) =>
          set((state) => ({
            blogs: [
              {
                id: uuidv4(),
                likes: 0,
                shares: 0,
                createdAt: new Date(),
                title,
                author,
                content,
                liked: false,
                shared: false,
              },
              ...state.blogs,
            ],
          })),
        removeBlog: (id) =>
          set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) })),

        findBlog(id) {
          return get().blogs.find((blog) => blog.id === id);
        },

        toggleLike(id) {
          return set((state) => ({
            blogs: state.blogs.map((blog) =>
              blog.id === id
                ? {
                    ...blog,
                    liked: !blog.liked,
                    likes: blog.liked ? blog.likes - 1 : blog.likes + 1,
                  }
                : blog
            ),
          }));
        },
        toggleShare(id) {
          return set((state) => ({
            blogs: state.blogs.map((blog) =>
              blog.id === id
                ? {
                    ...blog,
                    shared: !blog.shared,
                    shares: blog.shared ? blog.shares - 1 : blog.shares + 1,
                  }
                : blog
            ),
          }));
        },
        search(query, { filter = "title" }) {
          const blogs = get().blogs;
          return blogs.filter((blog) => {
            return blog[filter].toLowerCase().includes(query.toLowerCase());
          });
        },
      }),
      {
        name: "blog-storage",
      }
    )
  )
);
