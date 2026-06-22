import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckSquare,
  ChevronLeft,
  LayoutDashboard,
  LayoutPanelLeft,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import Button from "./ui/Button.jsx";
import Modal from "./ui/Modal.jsx";

const mainNav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/tasks", label: "My Tasks", icon: CheckSquare, end: false },
  { to: "/upcoming", label: "Upcoming", icon: CalendarDays, end: false },
];

const bottomNav = [
  { to: "/settings", label: "Settings", icon: Settings, end: false },
];

const COLLAPSED_KEY = "plannr_sidebar_collapsed";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    function handler(e) {
      setMatches(e.matches);
    }
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

export default function AppLayout({ children }) {
  const { logout, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem(COLLAPSED_KEY) === "true"
  );

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTablet = useMediaQuery("(min-width: 768px)");

  // Close drawer on breakpoint change
  useEffect(() => {
    if (isDesktop) setSidebarOpen(false);
  }, [isDesktop]);

  const toggleCollapse = useCallback(() => {
    if (isDesktop) {
      setSidebarCollapsed((prev) => {
        const next = !prev;
        localStorage.setItem(COLLAPSED_KEY, String(next));
        return next;
      });
    } else {
      setSidebarOpen((prev) => !prev);
    }
  }, [isDesktop]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  // Determine sidebar width
  const sidebarWidth = !isDesktop ? "w-[80vw] max-w-[300px]" : sidebarCollapsed ? "w-16" : "w-[220px]";
  const isExpanded = isDesktop ? !sidebarCollapsed : sidebarOpen;

  return (
    <div className="flex min-h-dvh bg-bg text-text">
      {/* Backdrop for mobile & tablet */}
      <AnimatePresence>
        {!isDesktop && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-20 bg-[rgba(0,0,0,0.45)]"
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={[
          "fixed top-0 left-0 z-30 flex h-dvh flex-col border-r border-border bg-surface transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          sidebarWidth,
          // Desktop: always visible, translate based on state
          "lg:translate-x-0",
          // Mobile/Tablet: translate based on open state
          !isDesktop && !sidebarOpen ? "-translate-x-full" : "translate-x-0",
        ].join(" ")}
      >
        {/* Header */}
        <div className="flex h-16 items-center gap-2 border-b border-border px-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-white">
            <LayoutPanelLeft className="h-5 w-5" />
          </span>
          <div
            className={[
              "overflow-hidden whitespace-nowrap transition-all duration-200",
              isExpanded ? "w-auto opacity-100" : "w-0 opacity-0",
            ].join(" ")}
          >
            <p className="text-sm font-semibold">Plannr</p>
            <p className="text-[11px] text-neutral">Plan better</p>
          </div>
          {/* Toggle button (desktop & tablet) */}
          {isTablet && (
            <button
              type="button"
              onClick={toggleCollapse}
              className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-lg text-neutral hover:bg-hover transition"
              aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            >
              {isDesktop ? (
                <ChevronLeft className={`h-4 w-4 transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`} />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Main nav */}
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-4">
          {mainNav.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              onClick={!isDesktop ? closeSidebar : undefined}
              title={isDesktop && sidebarCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                [
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-primary-light text-primary-dark"
                    : "text-neutral hover:bg-hover hover:text-text",
                ].join(" ")
              }
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" />
              <span
                className={[
                  "whitespace-nowrap transition-all duration-200",
                  isExpanded ? "w-auto opacity-100" : "w-0 overflow-hidden opacity-0",
                ].join(" ")}
              >
                {item.label}
              </span>
            </NavLink>
          ))}

          <div className="my-2 h-px w-full bg-border" />

          {bottomNav.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              onClick={!isDesktop ? closeSidebar : undefined}
              title={isDesktop && sidebarCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                [
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-primary-light text-primary-dark"
                    : "text-neutral hover:bg-hover hover:text-text",
                ].join(" ")
              }
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" />
              <span
                className={[
                  "whitespace-nowrap transition-all duration-200",
                  isExpanded ? "w-auto opacity-100" : "w-0 overflow-hidden opacity-0",
                ].join(" ")}
              >
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Theme toggle */}
        <div className="border-t border-border px-2 py-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={[
              "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-neutral transition-all duration-150 hover:bg-hover hover:text-text",
              isExpanded ? "" : "justify-center",
            ].join(" ")}
            title={isDesktop && sidebarCollapsed ? (isDark ? "Light mode" : "Dark mode") : undefined}
          >
            {isDark ? <Sun className="h-[18px] w-[18px] shrink-0" /> : <Moon className="h-[18px] w-[18px] shrink-0" />}
            <span
              className={[
                "whitespace-nowrap transition-all duration-200",
                isExpanded ? "w-auto opacity-100" : "w-0 overflow-hidden opacity-0",
              ].join(" ")}
            >
              {isDark ? "Light mode" : "Dark mode"}
            </span>
          </button>
        </div>

        {/* Footer: user info + logout */}
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-light text-primary-dark">
              <User className="h-4 w-4" />
            </span>
            <div
              className={[
                "min-w-0 overflow-hidden transition-all duration-200",
                isExpanded ? "w-auto opacity-100" : "w-0 opacity-0",
              ].join(" ")}
            >
              <p className="truncate text-xs font-medium text-text">{user?.name}</p>
              <p className="truncate text-[11px] text-neutral">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            className={[
              "mt-3 flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-sm text-neutral transition hover:bg-hover hover:text-text",
              isExpanded ? "" : "justify-center",
            ].join(" ")}
            title={isDesktop && sidebarCollapsed ? "Logout" : undefined}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span
              className={[
                "whitespace-nowrap transition-all duration-200",
                isExpanded ? "w-auto opacity-100" : "w-0 overflow-hidden opacity-0",
              ].join(" ")}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div
        className={[
          "flex min-h-dvh flex-1 flex-col transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          isDesktop ? (sidebarCollapsed ? "lg:ml-16" : "lg:ml-[220px]") : "",
        ].join(" ")}
      >
        {/* Mobile topbar */}
        {!isDesktop && (
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-surface px-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-lg text-text-secondary hover:bg-hover"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-white">
                <LayoutPanelLeft className="h-4 w-4" />
              </span>
              <p className="text-sm font-semibold">Plannr</p>
            </div>
            <div className="w-10" /> {/* Spacer for centering */}
          </header>
        )}

        <main className="flex-1">{children}</main>
      </div>

      {/* Logout confirmation modal */}
      <Modal isOpen={showLogoutConfirm} onClose={() => setShowLogoutConfirm(false)} title="Logout">
        <div className="flex flex-col gap-5">
          <p className="text-sm leading-6 text-text-secondary">
            Are you sure you want to logout? You will need to sign in again to access your tasks.
          </p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={() => setShowLogoutConfirm(false)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
