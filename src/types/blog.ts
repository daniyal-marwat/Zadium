export interface Blog {
  id: string;
  title: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
  shares: number;
  comments: number;
  liked: boolean;
  shared: boolean;
  tags: string[];
}

// No replies
export interface Comment {
  id: string;
  parentId: string | null;
  blogId: string;
  author: string;
  content: string;
  createdAt: Date;
  likes: number;
  liked: boolean;
}

export interface CommentWithReplies extends Comment {
  replies: CommentWithReplies[];
}
