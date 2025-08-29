import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { Edit } from "lucide-react";
import AddBlogModal from "../AddBlogModal";
import { useState } from "react";

export default function QuickActions() {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
            onClick={() => setIsModalOpen(true)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Write New Post
          </Button>
        </CardContent>
      </Card>
      <AddBlogModal open={isModalOpen} setOpen={setIsModalOpen} />
    </div>
  );
}
