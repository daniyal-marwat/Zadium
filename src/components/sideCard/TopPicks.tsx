import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { topPicks } from "@/algorithms/blog/topPicks";
import Item from "../shared/sideCard/SideCardItem";

export default function TopPicks({ className }: { className?: string }) {
  const topBlogs = topPicks({ limit: 3 });

  return (
    <Card className={`hidden lg:block h-fit ${className}`}>
      <CardHeader>
        <CardTitle>Top Picks</CardTitle>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="flex gap-6 flex-col">
          {topBlogs.map((blog) => (
            <Item
              key={blog.id}
              author={blog.author}
              title={blog.title}
              date={blog.createdAt}
              blogId={blog.id}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
