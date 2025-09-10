import { Link } from "@tanstack/react-router";
import dayjs from "dayjs";

export default function Item({
  author,
  title,
  date,
  blogId,
}: {
  author: string;
  title: string;
  date: string;
  blogId: string;
}) {
  return (
    <Link to="/blog/$blogId" params={{ blogId }}>
      <div className="cursor-pointer p-2 rounded">
        <h3 className="font-semibold">
          {title.length > 30 ? title.slice(0, 30) + "..." : title}
        </h3>
        <div className="flex  justify-between text-sm text-muted-foreground">
          <p>By {author}</p>
          <span>{dayjs(date).format("MMM D, YYYY")}</span>
        </div>
      </div>
    </Link>
  );
}
