import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`relative w-14 h-8 rounded-full glass border border-border flex items-center px-1 transition-colors ${className}`}
    >
      <span
        className={`absolute w-6 h-6 rounded-full bg-gradient-primary shadow-elegant flex items-center justify-center text-primary-foreground transition-transform duration-500 ${
          isDark ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </span>
      <Sun size={12} className={`ml-1 transition-opacity ${isDark ? "opacity-30" : "opacity-0"}`} />
      <Moon size={12} className={`ml-auto mr-1 transition-opacity ${isDark ? "opacity-0" : "opacity-30"}`} />
    </button>
  );
};
