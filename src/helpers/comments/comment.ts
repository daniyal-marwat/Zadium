import type { Comment, CommentWithReplies } from "@/types/blog";

export function buildTree(comments: Comment[], blogID: string) {
  const blogComments = comments.filter((c) => c.blogId === blogID);

  const map: Record<string, CommentWithReplies> = {};

  blogComments.forEach((comment) => {
    map[comment.id] = { ...comment, replies: [] };
  });

  const root: CommentWithReplies[] = [];

  blogComments.forEach((comment) => {
    if (comment.parentId === null) {
      root.push(map[comment.id]);
    } else {
      map[comment.parentId]?.replies.push(map[comment.id]);
    }
  });

  return root;
}
