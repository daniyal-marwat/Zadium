import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import unsplash from "@/lib/unsplash";
import { useQuery } from "@tanstack/react-query";
import { Loader, Plus, X } from "lucide-react";
import { useState } from "react";
import { useTextEditor } from "@/context/useTextEditor";

export default function AddImage() {
  const { text, setText, selectStartRef, selectEndRef } = useTextEditor();
  const [showModal, setShowModal] = useState(false);
  const [query, setQuery] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["blog-images", query],
    queryFn: async () => {
      const res = await unsplash.search.getPhotos({
        query,
      });
      return res.response?.results || [];
    },
    enabled: false,
  });

  function handleImageSelect(url: string) {
    const before = text.slice(0, selectStartRef.current);
    const after = text.slice(selectEndRef.current);
    const newText = `${before}![image](${url})${after}`;
    setText(newText);
    setShowModal(false);
    setQuery("");
  }
  return (
    <>
      {!showModal && (
        <Tooltip>
          <TooltipContent>Add image</TooltipContent>
          <TooltipTrigger asChild>
            <Button
              variant={"ghost"}
              onClick={() => setShowModal((prev) => !prev)}
            >
              <Plus />
            </Button>
          </TooltipTrigger>
        </Tooltip>
      )}
      {showModal && (
        <div className="absolute top-0 right-0">
          <Card className="w-64 sm:w-96 relative z-10 h-96 overflow-auto">
            <CardHeader>
              <CardTitle>Add image</CardTitle>
              <Button
                onClick={() => setShowModal(false)}
                variant={"ghost"}
                className="absolute right-2 top-2"
              >
                <X />
              </Button>
            </CardHeader>
            <CardContent>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault(); // stop form submission
                    if (query.trim()) refetch();
                  }
                }}
                placeholder="Search for image"
              />
              {isLoading && (
                <div className="my-4 flex justify-center">
                  <Loader className="animate-spin" />
                </div>
              )}
              {data && (
                <div className="flex flex-wrap gap-2 my-4">
                  {data.map((image) => (
                    <ImageBox
                      key={image.id}
                      smallUrl={image.urls.small}
                      rawUrl={image.urls.raw}
                      setSelectImageUrl={handleImageSelect}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}

function ImageBox({
  smallUrl,
  rawUrl,
  setSelectImageUrl,
}: {
  smallUrl: string;
  rawUrl: string;
  setSelectImageUrl?: (url: string) => void;
}) {
  return (
    <div
      className="rounded overflow-hidden cursor-pointer"
      onClick={() => setSelectImageUrl && setSelectImageUrl(rawUrl)}
    >
      <img
        src={smallUrl}
        alt="Uploaded"
        className="object-cover object-fit w-full h-full"
      />
    </div>
  );
}
