import type { User } from "@/types/user";
import { Card, CardContent } from "@/components/ui/card";

export default function Stats({ user }: { user: User }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-primary">
            {user.userBlogs.size}
          </div>
          <div className="text-sm text-muted-foreground">Posts</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-pink-500">
            {user.likedBlogs.size}
          </div>
          <div className="text-sm text-muted-foreground">Likes</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-500">
            {user.sharedBlogs.size}
          </div>
          <div className="text-sm text-muted-foreground">Shares</div>
        </CardContent>
      </Card>
    </div>
  );
}
