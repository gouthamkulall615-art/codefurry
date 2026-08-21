import { PiSun, PiMoon } from "react-icons/pi";
import { useTheme } from "../lib/ThemeContext";
import { cn } from "../lib/utils";

/**
 * Theme toggle button — shows moon in light mode, sun in dark mode.
 * Pass `className` to override styling for different backgrounds.
 */
export default function ThemeToggle({ className }) {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className={cn(
        "rounded-full p-2.5 transition-colors cursor-pointer",
        className
      )}
    >
      {theme === "light" ? (
        <PiMoon className="text-lg" />
      ) : (
        <PiSun className="text-lg" />
      )}
    </button>
  );
}
