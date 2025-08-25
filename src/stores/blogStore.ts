import type { Blog } from "@/types/blog";
import { create } from "zustand";
import { devtools, persist, combine } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { blogs } from "@/data/blogs";
import { getBlogKeywords } from "@/algorithms/blog/blogKeywords";

export const useBlogStore = create(
  devtools(
    persist(
      combine(
        {
          blogs: blogs as Blog[], // ✅ initial state
        },
        (set, get) => ({
          addBlog({
            title,
            author,
            content,
          }: Pick<Blog, "title" | "author" | "content">) {
            set((state) => ({
              blogs: [
                {
                  id: uuidv4(),
                  likes: 0,
                  shares: 0,
                  createdAt: new Date().toDateString(),
                  title,
                  author,
                  tags: getBlogKeywords(title, content),
                  content,
                  comments: 0,
                  liked: false,
                  shared: false,
                },
                ...state.blogs,
              ],
            }));
          },

          removeBlog(id: string) {
            set((state) => ({
              blogs: state.blogs.filter((b) => b.id !== id),
            }));
          },

          findBlog(id: string) {
            return get().blogs.find((blog) => blog.id === id);
          },

          toggleLike(id: string) {
            set((state) => ({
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

          toggleShare(id: string) {
            set((state) => ({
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
          incrementComments(id: string) {
            set((state) => ({
              blogs: state.blogs.map((blog) =>
                blog.id === id
                  ? {
                      ...blog,
                      comments: blog.comments + 1,
                    }
                  : blog
              ),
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
