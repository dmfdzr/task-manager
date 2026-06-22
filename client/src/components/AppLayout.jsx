import { motion } from "framer-motion";
import { CalendarDays, CheckSquare, LayoutDashboard, LayoutPanelLeft, LogOut, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/tasks", label: "My Tasks", icon: CheckSquare, end: false },
  { to: "/upcoming", label: "Upcoming", icon: CalendarDays, end: false },
  { to: "/settings", label: "Settings", icon: Settings, end: false },
];

export default function AppLayout({ children }) {
  const { logout, user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="min-h-dvh bg-[#f8f7fb] text-slate-950 lg:grid lg:grid-cols-[160px_1fr]"
    >
      <aside className="hidden border-r border-black/10 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-40 lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-black/10 px-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <LayoutPanelLeft className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Plannr</p>
            <p className="text-[11px] text-neutral">Plan better</p>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-2 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-2 rounded-md px-3 text-sm transition ${
                  isActive
                    ? "bg-primary-light font-medium text-primary-dark"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-black/10 p-3">
          <p className="truncate text-xs font-medium text-slate-800">{user?.name}</p>
          <p className="truncate text-[11px] text-neutral">{user?.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 flex min-h-10 w-full items-center gap-2 rounded-md px-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-black/10 bg-white/95 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <LayoutPanelLeft className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Plannr</p>
            <p className="text-[11px] text-neutral">Plan better. Do more.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="grid h-10 w-10 place-items-center rounded-md text-slate-600 hover:bg-slate-100"
          aria-label="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-20 flex border-t border-black/10 bg-white/95 backdrop-blur lg:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition ${
                isActive ? "text-primary-dark" : "text-slate-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`grid h-7 w-7 place-items-center rounded-lg transition ${isActive ? "bg-primary-light" : ""}`}>
                  <item.icon className="h-4 w-4" />
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <main className="pb-16 lg:col-start-2 lg:ml-40 lg:pb-0">{children}</main>
    </motion.div>
  );
}
