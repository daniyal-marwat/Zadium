import BlogList from "@/components/BlogList";
import TopPicks from "@/components/TopPicks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex gap-8 h-[calc(100vh-124px)] ">
      <div className="flex-3 overflow-auto scrollbar-hide ">
        <BlogList />
      </div>
      <TopPicks className="flex-1" />
    </div>
  );
}
