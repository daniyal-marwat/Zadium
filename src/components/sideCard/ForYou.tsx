import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Item from "../shared/sideCard/SideCardItem";
import forYou from "@/algorithms/blog/forYou";

export default function ForYou({ className }: { className?: string }) {
  const forYouBlogs = forYou();

  return (
    <Card className={`hidden lg:block h-fit ${className}`}>
      <CardHeader>
        <CardTitle>For You</CardTitle>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="flex gap-6 flex-col">
          {forYouBlogs.map((blog) => (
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
