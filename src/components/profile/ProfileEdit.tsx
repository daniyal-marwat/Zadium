import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ProfileEditModal } from "./ProfileEditModal";

export default function ProfileEdit() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      <div
        className="flex gap-2"
        onClick={() => {
          setIsEditing(true);
        }}
      >
        <Button variant="outline">
          <Settings className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>
      <ProfileEditModal open={isEditing} onOpenChange={setIsEditing} />
    </div>
  );
}
