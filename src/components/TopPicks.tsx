import { Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { topPicks } from "@/algorithms/blog/topPicks";
import dayjs from "dayjs";

export default function TopPicks({ className }: { className?: string }) {
  const topBlogs = topPicks({ limit: 3 });

  return (
    <Card className={`hidden md:block h-fit ${className}`}>
      <CardHeader>
        <CardTitle>Top Picks</CardTitle>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="flex gap-4 flex-col">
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

function Item({
  author,
  title,
  date,
  blogId,
}: {
  author: string;
  title: string;
  date: string;
  blogId: string;
}) {
  return (
    <Link to="/blog/$blogId" params={{ blogId }}>
      <Card className="hover:bg-muted cursor-pointer">
        <CardHeader>
          <h3 className="font-semibold">
            {title.length > 30 ? title.slice(0, 30) + "..." : title}
          </h3>
        </CardHeader>
        <CardContent>
          <div className="flex  justify-between text-sm text-muted-foreground">
            <p>By {author}</p>
            <span>{dayjs(date).format("MMM D, YYYY")}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
