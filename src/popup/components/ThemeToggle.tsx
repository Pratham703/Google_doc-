import { Moon, Sun } from "lucide-react";
import IconButton from "./IconButton";

export default function ThemeToggle() {
  const isDark = document.documentElement.classList.contains("dark");

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <IconButton onClick={toggleTheme} title="Toggle theme">
      {isDark ? <Sun size={14} /> : <Moon size={14} />}
    </IconButton>
  );
}
