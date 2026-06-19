import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      data-testid="theme-toggle"
      onClick={toggle}
      aria-label="Toggle theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors ${className}`}
    >
      <Sun className={`w-5 h-5 text-amber-500 transition-all ${isDark ? "scale-0 rotate-90" : "scale-100 rotate-0"} absolute`} />
      <Moon className={`w-5 h-5 text-slate-300 transition-all ${isDark ? "scale-100 rotate-0" : "scale-0 -rotate-90"} absolute`} />
    </button>
  );
}
