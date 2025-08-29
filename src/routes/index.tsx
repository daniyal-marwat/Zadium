import BlogList from "@/components/BlogList";
import ForYou from "@/components/sideCard/ForYou";
import TopPicks from "@/components/sideCard/TopPicks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="grid lg:grid-cols-[3fr_1fr] gap-8 h-full">
      <div className="overflow-auto scrollbar-hide">
        <BlogList />
      </div>
      <div className="hidden lg:grid grid-rows-2 gap-2">
        <ForYou />
        <TopPicks />
      </div>
    </div>
  );
}
