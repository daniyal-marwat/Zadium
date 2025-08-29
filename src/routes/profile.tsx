import { createFileRoute } from "@tanstack/react-router";
import { useUserStore } from "@/stores/userStore";
import { useBlogStore } from "@/stores/blogStore";
import type { Blog as BlogType } from "@/types/blog";
import ProfileInfo from "@/components/profile/ProfileInfo";
import Stats from "@/components/profile/Stats";
import RecentReads from "@/components/profile/RecentReads";
import Interests from "@/components/profile/Interests";
import QuickActions from "@/components/profile/QuickActions";
import ProfileBlogs from "@/components/profile/Blogs";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  // Mock data for the profile

  const user = useUserStore((state) => state.user);
  const findBlog = useBlogStore.getState().findBlog;
  const recentRead: BlogType[] = [];
  user.readedBlogs.forEach((blogId) => {
    const blog = findBlog(blogId);
    if (blog) {
      recentRead.push(blog);
    }
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <ProfileInfo user={user} />
      <Stats user={user} />

      <div className="grid lg:grid-cols-[1fr_400px] gap-6">
        <RecentReads blogs={recentRead} />
        <div className="flex flex-col gap-4">
          <Interests interests={Array.from(user.interests)} />
          <QuickActions />
        </div>
      </div>
      <ProfileBlogs />
    </div>
  );
}
