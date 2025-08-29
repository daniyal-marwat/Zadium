import { Input } from "../ui/input";
import AddBlog from "../AddBlog";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useSidebarContext } from "@/hooks/useSidebarContext";

export default function Navbar() {
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { toggle } = useSidebarContext();

  function handleSearchSubmit() {
    navigate({
      to: "/search",
      search: {
        q: searchQuery,
      },
    });
    setSearchQuery("");
    inputRef.current?.blur();
  }

  return (
    <nav className="p-2 z-11 sm:p-4 flex justify-between gap-4 items-center border-b  bg-background">
      <AnimatePresence mode="popLayout" initial={false}>
        {!searchActive && (
          <motion.div
            variants={{
              visible: {
                opacity: 1,
              },
              hidden: {
                opacity: 0,
              },
            }}
            exit="hidden"
            animate="visible"
            initial="hidden"
            className="flex items-center justify-center gap-4"
          >
            <Menu className="cursor-pointer translate-y-1/5" onClick={toggle} />
            <Link to="/" className={cn("text-2xl select-none font-bold")}>
              <span className="text-4xl font-black">Z</span>adium
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.form
        layout
        onSubmit={(e) => {
          e.preventDefault();
          handleSearchSubmit();
        }}
        initial={false}
        style={{
          width: searchActive ? "100%" : "448px",
        }}
        className={cn("relative flex items-center")}
      >
        <motion.div layout className="w-full">
          <Input
            ref={inputRef}
            onFocus={() => setSearchActive(true)}
            onBlur={() => setSearchActive(false)}
            className="text-sm pr-8 w-full"
            placeholder="Search Blog"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </motion.div>
        <motion.div
          layout
          className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
        >
          <Search
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSearchSubmit();
            }}
            size={18}
          />
        </motion.div>
      </motion.form>
      <AnimatePresence mode="popLayout" initial={false}>
        {!searchActive && (
          <motion.div
            variants={{
              visible: {
                opacity: 1,
              },
              hidden: {
                opacity: 0,
              },
            }}
            exit="hidden"
            animate="visible"
            initial="hidden"
            className={cn("flex")}
          >
            <AddBlog />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
