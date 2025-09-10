import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { topPicks } from "@/helpers/blogs/topPicks";
import Item from "@/components/SideCardItem";

export default function TopPicks({ className }: { className?: string }) {
  const topBlogs = topPicks({ limit: 3 });

  return (
    <Card className={`h-full ${className}`}>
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
