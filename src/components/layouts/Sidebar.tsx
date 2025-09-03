import { useIsMobile } from "@/hooks/use-mobile";
import { useSidebarContext } from "@/hooks/useSidebarContext";
import { cn } from "@/lib/utils";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Home, User } from "lucide-react";
import { motion } from "motion/react";
import ThemeToggle from "../ThemeToggle";

export default function AppSidebar() {
  const { isOpen, toggle } = useSidebarContext();
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { matches } = useRouterState({
    select(state) {
      return state;
    },
  });

  return (
    <motion.aside
      variants={{
        hidden: { width: 0, overflow: "hidden" },
        visible: {
          width: 250,
        },
      }}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      className={cn(
        "h-full border-r bg-white dark:bg-black",
        isMobile && "absolute z-999"
      )}
    >
      <div className="flex flex-col justify-between h-full">
        <div className="py-8 flex flex-col gap-4 select-none">
          <div
            className="flex gap-4 px-4 py-2 cursor-pointer relative ml-1"
            onClick={() => {
              navigate({
                to: "/",
              });
              setTimeout(() => {
                toggle();
              }, 500);
            }}
          >
            {matches[1].routeId === "/" && (
              <motion.div
                layoutId="sidebar-indicator"
                className="absolute bg-black dark:bg-white h-full w-[1px] left-0 top-0"
              />
            )}

            <div>
              <Home />
            </div>
            <div>Home</div>
          </div>
          <div
            className="flex gap-4 ml-1 px-4 py-2 cursor-pointer  border-white relative"
            onClick={() => {
              navigate({
                to: "/profile",
              });
              setTimeout(() => {
                toggle();
              }, 500);
            }}
          >
            {matches[1].routeId === "/profile" && (
              <motion.div
                layoutId="sidebar-indicator"
                className="absolute bg-black dark:bg-white h-full w-[1px] left-0 top-0"
              />
            )}

            <div>
              <User />
            </div>
            <div>Profile</div>
          </div>
        </div>
        <div className="flex my-4 mx-2">
          <ThemeToggle />
        </div>
      </div>
    </motion.aside>
  );
}
