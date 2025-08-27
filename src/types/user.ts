export interface User {
  name: string;
  likedBlogs: Set<string>;
  sharedBlogs: Set<string>;

  viewedCategories: Record<string, number>;
  readedBlogs: Set<string>;
}
