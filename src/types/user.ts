export interface User {
  name: string;
  likedBlogs: Set<string>;
  sharedBlogs: Set<string>;
}
