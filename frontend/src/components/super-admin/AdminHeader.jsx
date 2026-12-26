
import { LogOut, ShieldCheck, Bell } from "lucide-react";

export default function AdminHeader({ admin, onLogout }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-5 md:px-8 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          Super Admin Panel
        </h2>
        <p className="text-xs text-slate-500">
          Manage your Odisha Yatra platform
        </p>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button
          type="button"
          className="relative w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-500"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden sm:flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <ShieldCheck size={21} className="text-emerald-700" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              {admin?.fullname || "Super Admin"}
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 rounded-xl bg-red-50 px-3 md:px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
