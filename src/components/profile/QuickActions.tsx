import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export default function QuickActions() {
  const navigate = useNavigate();
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => navigate({ to: "/create" })}
          >
            <Edit className="w-4 h-4 mr-2" />
            Write New Post
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
