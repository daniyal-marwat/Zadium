import type { Blog } from "@/types/blog";
import { create } from "zustand";
import { devtools, persist, combine } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { blogs } from "@/data/blogs";
import { getBlogKeywords } from "@/helpers/blogs/blogKeywords";
import { useUserStore } from "./userStore";

// Convert initial blogs array to object with blog ID as key
const initialBlogsObject = blogs.reduce(
  (acc, blog) => {
    acc[blog.id] = blog;
    return acc;
  },
  {} as Record<string, Blog>
);

export const useBlogStore = create(
  devtools(
    persist(
      combine(
        {
          blogs: initialBlogsObject,
          blogsOrder: Object.keys(initialBlogsObject), // ✅ initial state as array
        },
        (set, get) => ({
          addBlog({ title, content }: Pick<Blog, "title" | "content">) {
            const newBlog: Blog = {
              id: uuidv4(),
              likes: 0,
              shares: 0,
              createdAt: new Date().toDateString(),
              title,
              author: useUserStore.getState().user.name,
              tags: getBlogKeywords(title, content),
              content,
              comments: 0,
            };

            set((state) => ({
              blogs: {
                [newBlog.id]: newBlog,
                ...state.blogs,
              },
              blogsOrder: [newBlog.id, ...state.blogsOrder],
            }));
            return newBlog;
          },

          removeBlog(id: string) {
            set((state) => {
              const newBlogs = { ...state.blogs };
              delete newBlogs[id];
              return { blogs: newBlogs };
            });
          },

          findBlog(id: string) {
            return get().blogs[id] || null;
          },

          incrementLike(id: string) {
            set((state) => ({
              blogs: {
                ...state.blogs,
                [id]: {
                  ...state.blogs[id],
                  likes: state.blogs[id].likes + 1,
                },
              },
            }));
          },

          decrementLike(id: string) {
            set((state) => ({
              blogs: {
                ...state.blogs,
                [id]: {
                  ...state.blogs[id],
                  likes: Math.max(0, state.blogs[id].likes - 1),
                },
              },
            }));
          },

          incrementShare(id: string) {
            set((state) => ({
              blogs: {
                ...state.blogs,
                [id]: {
                  ...state.blogs[id],
                  shares: state.blogs[id].shares + 1,
                },
              },
            }));
          },

          decrementShare(id: string) {
            set((state) => ({
              blogs: {
                ...state.blogs,
                [id]: {
                  ...state.blogs[id],
                  shares: Math.max(0, state.blogs[id].shares - 1),
                },
              },
            }));
          },
          incrementComments(id: string) {
            set((state) => ({
              blogs: {
                ...state.blogs,
                [id]: {
                  ...state.blogs[id],
                  comments: state.blogs[id].comments + 1,
                },
              },
            }));
          },
        })
      ),
      {
        name: "blog-storage",
      }
    )
  )
);
