import type { User } from "@/types/user";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UserState {
  user: User;
  addBlogToLiked: (blogId: string) => void;
  deleteBlogFromLiked: (blogId: string) => void;
  addBlogToShared: (blogId: string) => void;
  deleteBlogFromShared: (blogId: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: {
        name: "You",
        likedBlogs: new Set<string>(),
        sharedBlogs: new Set<string>(),
      },
      addBlogToLiked: (blogId: string) => {
        set((state) => {
          const isAlreadyLiked = state.user.likedBlogs.has(blogId);
          if (!isAlreadyLiked) {
            state.user.likedBlogs.add(blogId);
          }
          return { user: { ...state.user } };
        });
      },
      deleteBlogFromLiked: (blogId: string) => {
        set((state) => {
          state.user.likedBlogs.delete(blogId);
          return { user: { ...state.user } };
        });
      },
      addBlogToShared: (blogId: string) => {
        set((state) => {
          const isAlreadyShared = state.user.sharedBlogs.has(blogId);
          if (!isAlreadyShared) {
            state.user.sharedBlogs.add(blogId);
          }
          return { user: { ...state.user } };
        });
      },
      deleteBlogFromShared: (blogId: string) => {
        set((state) => {
          state.user.sharedBlogs.delete(blogId);
          return { user: { ...state.user } };
        });
      },
    }),

    {
      name: "user-storage",
      storage: createJSONStorage(() => localStorage, {
        replacer(_key, value) {
          if (value instanceof Set) {
            return { __type: "Set", value: Array.from(value) };
          }
          return value;
        },
        reviver(_key, value) {
          if (value && value.__type === "Set") {
            return new Set(value.value);
          }
          return value;
        },
      }),
    }
  )
);
