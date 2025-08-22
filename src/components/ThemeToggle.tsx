import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useThemeStore } from "@/stores/themeStore";

export default function ThemeToggle() {
  const { toggleTheme, darkMode } = useThemeStore();
  return (
    <Button variant={"ghost"} onClick={toggleTheme}>
      {darkMode ? <Sun /> : <Moon />}
    </Button>
  );
}
