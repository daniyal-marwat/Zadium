import Blog from "@/components/Blog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { search as Nsearch } from "@/helpers/blogs/blogs";
import { cn } from "@/lib/utils";
import { useSearchHistoryStore } from "@/stores/searchHistoryStore";
import type { SearchHistory } from "@/types/searchHistory";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect } from "react";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().optional(),
  filter: z.enum(["title", "author"]).optional(),
});

export const Route = createFileRoute("/search/")({
  component: RouteComponent,
  validateSearch: searchSchema,
});

function RouteComponent() {
  const { q: query, filter } = Route.useSearch();

  // add search history
  useEffect(() => {
    if (query) {
      useSearchHistoryStore.getState().addToHistory(query);
    }
  }, [query]);

  if (!query) return <SearchHistory />;

  const results = Nsearch(query, { filter });

  return (
    <div className="sm:px-16 py-8">
      <div className="">
        <div className="flex items-center justify-between">
          <div className="font-semibold text-4xl">
            <h1 className="inline text-muted-foreground">
              Search Results for{" "}
            </h1>
            <span>{query}</span>
          </div>
          <div className="self-end">
            <Filters />
          </div>
        </div>
      </div>
      <div className="my-16 flex gap-6 flex-col">
        {results.length === 0 && (
          <p className="text-center text-lg sm:text-2xl text-muted-foreground">
            No results found.
          </p>
        )}
        {results.map((blog) => (
          <Blog key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}

function SearchHistory() {
  const history = useSearchHistoryStore((state) => state.history);

  return (
    <div className="sm:px-16 py-8 ">
      <h1 className="font-semibold text-4xl">Recent Searches</h1>
      {history.length === 0 && (
        <p className="text-center mt-16 text-lg sm:text-2xl text-muted-foreground">
          No recent searches found.
        </p>
      )}
      <div className="my-16 flex flex-col gap-4">
        {history.map((item) => (
          <HistoryRow key={item.id} history={item} />
        ))}
      </div>
    </div>
  );
}

function HistoryRow({ history }: { history: SearchHistory }) {
  const removeHistory = useSearchHistoryStore.getState().removeFromHistory;
  const navigate = useNavigate();
  return (
    <Card
      className="px-4 py-2 text-md sm:px-6 sm:py-3 flex flex-row items-center justify-between cursor-pointer select-none"
      onClick={() => navigate({ to: "/search", search: { q: history.query } })}
    >
      <p>{history.query}</p>
      <Button
        variant={"ghost"}
        onClick={(e) => {
          e.stopPropagation();
          removeHistory(history.id);
        }}
      >
        <X />
      </Button>
    </Card>
  );
}

function Filters() {
  const { filter } = Route.useSearch();
  const activeFilter = filter;
  const navigate = useNavigate();
  function setFilter(newFilter: "title" | "author") {
    navigate({
      to: "/search",
      search: (old) => {
        return {
          ...old,
          filter: newFilter,
        };
      },
    });
  }

  return (
    <div className="flex gap-4 items-center font-semibold text-muted-foreground select-none">
      <span
        onClick={() => setFilter("title")}
        className={cn(
          " pb-1 cursor-pointer",
          activeFilter === "title" &&
            "border-b-2 border-black dark:border-white"
        )}
      >
        Title
      </span>
      <span
        onClick={() => setFilter("author")}
        className={cn(
          " pb-1 cursor-pointer",
          activeFilter === "author" &&
            "border-b-2 border-black dark:border-white"
        )}
      >
        Author
      </span>
    </div>
  );
}
