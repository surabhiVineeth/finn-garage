import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { Concierge } from "./Concierge";

const nav = [
  { to: "/", label: "My Car", icon: "●" },
  { to: "/browse", label: "Browse Fleet", icon: "◧" },
  { to: "/swap", label: "Swap", icon: "⇌" },
  { to: "/condition", label: "Condition Scan", icon: "◎" },
  { to: "/passport", label: "Carbon Passport", icon: "✦" },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex bg-mesh
      dark:text-ink-100 text-finn-ink">
      <aside
        className="hidden md:flex w-60 shrink-0 flex-col px-5 py-6 sticky top-0 h-screen border-r
          dark:border-ink-800/80
          border-finn-grey100"
      >
        <div className="flex items-center gap-2 mb-10 px-1">
          <div className="w-7 h-7 rounded-md bg-accent grid place-items-center text-ink-950 font-black text-sm">
            F
          </div>
          <span className="font-semibold tracking-tight dark:text-ink-50 text-finn-ink">
            FINN Garage
          </span>
        </div>

        <nav className="flex flex-col gap-1 text-sm">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "dark:bg-ink-800 dark:text-ink-50 bg-finn-grey50 text-finn-ink"
                    : "dark:text-ink-300 dark:hover:text-ink-100 dark:hover:bg-ink-900 text-finn-grey600 hover:text-finn-ink hover:bg-finn-grey50"
                }`
              }
            >
              <span className="dark:text-ink-400 text-finn-grey400 w-4 text-center">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t dark:border-ink-800 border-finn-grey100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-widest dark:text-ink-400 text-finn-grey400">
              Theme
            </span>
            <ThemeToggle />
          </div>
          <div className="text-[11px] dark:text-ink-400 text-finn-grey400 space-y-1">
            <div>Speculative concept</div>
            <div>Built for FINN · 2026</div>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header
          className="md:hidden flex items-center justify-between px-5 py-4 border-b
            dark:border-ink-800 border-finn-grey100"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-accent grid place-items-center text-ink-950 font-black text-sm">
              F
            </div>
            <span className="font-semibold tracking-tight">FINN Garage</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        <nav
          className="md:hidden flex gap-1 text-xs px-5 py-3 overflow-x-auto border-b
          dark:border-ink-800 border-finn-grey100"
        >
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-md whitespace-nowrap ${
                  isActive
                    ? "dark:bg-ink-800 dark:text-ink-50 bg-finn-grey50 text-finn-ink"
                    : "dark:text-ink-300 text-finn-grey600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Concierge />
    </div>
  );
}
