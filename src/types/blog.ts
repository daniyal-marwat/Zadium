export interface Blog {
  id: string;
  title: string;
  author: string;
  content: string;
  createdAt: Date;
  likes: number;
  // comments: BlogComment[];
  shares: number;
  liked: boolean;
  shared: boolean;
}
export interface BlogComment {
  id: string;
  blogId: string;
  author: string;
  content: string;
  createdAt: Date;
}
