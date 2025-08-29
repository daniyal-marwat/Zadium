import type { User } from "@/types/user";

export const defaultUser: User = {
  name: "John Doe",
  email: "john.doe@example.com",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  cover:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=200&fit=crop",
  bio: "Passionate software developer and tech enthusiast. Love sharing insights about web development, programming best practices, and emerging technologies.",
  location: "San Francisco, CA",
  website: "https://johndoe.dev",
  joined: "2023-01-15",

  userBlogs: new Set<string>(),
  interests: new Set<string>([
    "Technology",
    "Web Development",
    "Design",
    "AI",
    "Startups",
    "Travel",
  ]),

  likedBlogs: new Set<string>(),
  sharedBlogs: new Set<string>(),

  viewedCategories: {},
  readedBlogs: new Set<string>(),
};
