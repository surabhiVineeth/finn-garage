import { motion } from "framer-motion";
import { useTheme } from "../store/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="relative w-14 h-7 rounded-full border transition-colors
        dark:bg-ink-800 dark:border-ink-700
        bg-finn-grey50 border-finn-grey100"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`absolute top-0.5 w-6 h-6 rounded-full shadow-md
          ${isDark
            ? "right-0.5 bg-accent"
            : "left-0.5 bg-finn-ink"}`}
      />
      <span className="absolute inset-0 flex items-center justify-between px-1.5 text-[10px]">
        <span className={isDark ? "opacity-40" : "opacity-0"}>☀</span>
        <span className={isDark ? "opacity-0" : "opacity-40"}>☾</span>
      </span>
    </button>
  );
}
