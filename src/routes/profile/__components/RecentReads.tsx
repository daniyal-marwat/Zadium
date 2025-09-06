import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Blog as BlogType } from "@/types/blog";
import { BookOpen } from "lucide-react";
import Blog from "@/components/Blog";

export default function RecentReads({ blogs }: { blogs: BlogType[] }) {
  return (
    <div>
      {/* Recent Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Recent Reads
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 scrollbar-hide max-h-[400px] overflow-y-auto">
          {blogs.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">No recent reads</p>
            </div>
          )}
          <div>
            {blogs.map((b) => (
              <Blog key={b.id} blog={b} size="sm" className="py-4" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
