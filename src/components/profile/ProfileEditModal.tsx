import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUserStore } from "@/stores/userStore";

interface ProfileEditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().optional(),
  website: z.string().optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
});

type ProfileData = z.infer<typeof formSchema>;

export function ProfileEditModal({
  open,
  onOpenChange,
}: ProfileEditModalProps) {
  const user = useUserStore((state) => state.user);
  const updateUser = useUserStore.getState().updateUser;
  const { register, handleSubmit, reset } = useForm<ProfileData>({
    defaultValues: {
      name: user.name,
      email: user.email,
      website: user.website,
      bio: user.bio,
      location: user.location,
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: ProfileData) => {
    updateUser(data);
    onOpenChange(false);
  };

  function handleCloseModal() {
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <Input {...register("name")} id="name" placeholder="John Doe" />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="john.doe@example.com"
              {...register("email")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="bio" className="text-sm font-medium">
              Bio
            </label>
            <Textarea
              id="bio"
              placeholder="Passionate software developer."
              className="min-h-20"
              {...register("bio")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium">
              Location
            </label>
            <Input
              id="location"
              placeholder="San Francisco, CA"
              {...register("location")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="website" className="text-sm font-medium">
              Website
            </label>
            <Input
              id="website"
              type="url"
              placeholder="https://johndoe.dev"
              {...register("website")}
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
