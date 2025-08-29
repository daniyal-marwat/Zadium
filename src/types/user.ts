export interface User {
  name: string;
  email?: string;
  avatar?: string;
  cover?: string;
  bio?: string;
  location?: string;
  website?: string;
  joined: string;

  userBlogs: Set<string>;
  interests: Set<string>;

  likedBlogs: Set<string>;
  sharedBlogs: Set<string>;

  viewedCategories: Record<string, number>;
  readedBlogs: Set<string>;
}
