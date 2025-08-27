import BlogList from "@/components/BlogList";
import ForYou from "@/components/sideCard/ForYou";
import TopPicks from "@/components/sideCard/TopPicks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="grid md:grid-cols-[1fr_auto] gap-8 h-[calc(100vh-124px)] ">
      <div className="overflow-auto scrollbar-hide ">
        <BlogList />
      </div>
      <div className=" grid grid-rows-2 gap-2 overflow-hidden">
        <ForYou />
        <TopPicks />
      </div>
    </div>
  );
}
