import type { User } from "@/types/user";
import { defaultUser } from "@/data/user";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UserState {
  user: User;
  addBlogToLiked: (blogId: string) => void;
  deleteBlogFromLiked: (blogId: string) => void;

  addBlogToShared: (blogId: string) => void;
  deleteBlogFromShared: (blogId: string) => void;

  updateViewedCategory: (categories: string[], time: number) => void;
  addBlogToReaded: (blogId: string) => void;

  addBlogToUserBlogs: (blogId: string) => void;

  updateUser: (userData: Partial<User>) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: defaultUser,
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
            state.user.sharedBlogs = new Set([
              blogId,
              ...state.user.sharedBlogs,
            ]);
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
      updateViewedCategory: (categories, time) => {
        set((state) => {
          categories.forEach((category) => {
            const currentValue = state.user.viewedCategories[category];
            if (!currentValue) {
              state.user.viewedCategories[category] = time;
            } else {
              state.user.viewedCategories[category] += time;
            }
          });
          return { user: { ...state.user } };
        });
      },
      addBlogToReaded: (blogId: string) => {
        set((state) => {
          state.user.readedBlogs.add(blogId);
          return { user: { ...state.user } };
        });
      },
      addBlogToUserBlogs(blogId) {
        set((state) => {
          // state.user.userBlogs.add(blogId);
          state.user.userBlogs = new Set([blogId, ...state.user.userBlogs]);
          return { user: { ...state.user } };
        });
      },
      updateUser(userData) {
        set((state) => {
          state.user = { ...state.user, ...userData };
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
          if (
            value &&
            typeof value === "object" &&
            "__type" in value &&
            value.__type === "Set" &&
            "value" in value
          ) {
            return new Set(value.value as string[]);
          }
          return value;
        },
      }),
    }
  )
);
