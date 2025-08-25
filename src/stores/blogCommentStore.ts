import { comments } from "@/data/blogComments";
import type { Comment } from "@/types/blog";
import { v4 } from "uuid";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface BlogCommentStore {
  comments: Record<string, Comment[]>;
  addComment: (
    blogId: string,
    content: string,
    parentId?: string | null
  ) => void;
  toggleLike: (blogId: string, commentId: string) => void;
}

export const useBlogCommentStore = create<BlogCommentStore>()(
  devtools(
    persist(
      (set) => ({
        comments: comments,
        addComment(blogId, content, parentId = null) {
          const newComment: Comment = {
            id: v4(),
            blogId,
            content,
            author: "You",
            createdAt: new Date(),
            likes: 0,
            parentId: parentId,
            liked: false,
          };
          set((state) => ({
            comments: {
              ...state.comments,
              [blogId]: [newComment, ...(state.comments[blogId] || [])],
            },
          }));
        },
        toggleLike(blogId, commentId) {
          set((state) => {
            return {
              comments: {
                ...state.comments,
                [blogId]: state.comments[blogId].map((c) => {
                  if (c.id === commentId) {
                    const updatedComment = {
                      ...c,
                      liked: !c.liked,
                      likes: c.liked ? c.likes - 1 : c.likes + 1,
                    };
                    return updatedComment;
                  }
                  return c;
                }),
              },
            };
          });
        },
      }),
      {
        name: "blogComment",
      }
    )
  )
);
