import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, MapPin, Calendar, Mail, Globe, User } from "lucide-react";
import type { User as UserType } from "@/types/user";
import ProfileEdit from "./ProfileEdit";

export default function ProfileInfo({ user }: { user: UserType }) {
  return (
    <Card className="overflow-hidden pt-0">
      {/* Cover Image */}
      <div
        className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative"
        style={
          user.cover
            ? {
                backgroundImage: `url(${user.cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <Button
          variant="outline"
          size="sm"
          className="absolute top-4 right-4 bg-white/90 hover:bg-white"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Cover
        </Button>
      </div>

      <CardContent className="pt-0">
        <div className="flex flex-col sm:flex-row gap-6 relative z-10">
          {/* Avatar */}
          <div className="relative">
            <div
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gray-200"
              style={{
                backgroundImage: `url(${user.avatar})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {!user.avatar && (
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted-foreground">
                    <User />
                  </p>
                </div>
              )}
            </div>
            <Button
              size="icon"
              className="absolute  inset-0 w-8 h-8 rounded-full cursor-pointer "
            >
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          {/* Profile Info */}
          <div className="flex-1 mt-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">{user.name}</h1>
                {user.bio && (
                  <p className="mt-2 text-sm max-w-md">{user.bio}</p>
                )}

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                  {user.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {user.location}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {user.joined}
                  </div>
                  {user.email && (
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </div>
                  )}
                  {user.website && (
                    <div className="flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      <a href="#" className="text-primary hover:underline">
                        {user.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <ProfileEdit />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
