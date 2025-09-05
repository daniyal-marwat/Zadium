import { createFileRoute } from "@tanstack/react-router";
import { useUserStore } from "@/stores/userStore";
import { useBlogStore } from "@/stores/blogStore";
import type { Blog as BlogType } from "@/types/blog";
import ProfileInfo from "./__components/ProfileInfo";
import Stats from "./__components/Stats";
import RecentReads from "./__components/RecentReads";
import Interests from "./__components/Interests";
import QuickActions from "./__components/QuickActions";
import ProfileBlogs from "./__components/Blogs";

export const Route = createFileRoute("/profile/")({
  component: RouteComponent,
});

function RouteComponent() {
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
