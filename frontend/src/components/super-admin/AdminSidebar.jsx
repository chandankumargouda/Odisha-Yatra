
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  MapPin,
  TrendingUp,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  Globe,
} from "lucide-react";

const menuItems = [
  {
    title: "Overview",
    path: "/super-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Manager Management",
    path: "/super-admin/managers",
    icon: Users,
  },
  {
    title: "Destinations",
    path: "/super-admin/destinations",
    icon: MapPin,
  },
  {
    title: "Weekly Popular",
    path: "/super-admin/popular",
    icon: TrendingUp,
  },
  {
    title: "Analytics",
    path: "/super-admin/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Settings",
    path: "/super-admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  return (
    <aside className="w-full lg:w-64 lg:min-h-screen bg-white border-r border-slate-200 flex flex-col shrink-0">
      {/* Logo */}
      <div className="h-20 px-6 flex items-center gap-3 border-b border-slate-100">
        <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
          <ShieldCheck size={27} className="text-emerald-600" />
        </div>

        <div>
          <h1 className="text-lg font-extrabold text-slate-800">
            Odisha Yatra
          </h1>
          <p className="text-xs text-slate-500">Admin Control Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4 flex-1">
        <p className="px-3 mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto">
          {menuItems.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/super-admin/dashboard"}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
                }`
              }
            >
              <Icon size={19} />
              <span>{title}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="hidden lg:block p-4 border-t border-slate-100">
        <div className="rounded-xl bg-emerald-50 p-4">
          <Globe size={22} className="text-emerald-600 mb-2" />
          <p className="text-sm font-semibold text-slate-800">
            Odisha Yatra
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Explore the beauty of Odisha.
          </p>
        </div>
      </div>
    </aside>
  );
}
