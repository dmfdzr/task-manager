import { CalendarDays, CheckSquare, LayoutDashboard, LayoutPanelLeft, LogOut, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/", label: "My Tasks", icon: CheckSquare },
  { to: "/", label: "Upcoming", icon: CalendarDays },
  { to: "/", label: "Settings", icon: Settings },
];

export default function AppLayout({ children }) {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-dvh bg-[#f8f7fb] text-slate-950 lg:grid lg:grid-cols-[160px_1fr]">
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
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-2 rounded-md px-3 text-sm transition ${
                  isActive && item.label === "Dashboard"
                    ? "bg-primary-light text-primary-dark"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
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

      <main className="lg:col-start-2 lg:ml-40">{children}</main>
    </div>
  );
}
