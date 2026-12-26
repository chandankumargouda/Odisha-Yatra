
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  PlusCircle,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
  LogOut,
  ArrowRight,
  LayoutDashboard,
  UserCircle,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function ManagerDashboard() {
  const navigate = useNavigate();

  const {
    destinationManager,
    handleDestinationManagerLogout,
    loading,
  } = useAuth();

  const handleLogout = async () => {
    try {
      await handleDestinationManagerLogout();
      navigate("/login/manager", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const features = [
    {
      title: "Add Destination",
      description: "Submit a new tourist destination for approval.",
      icon: PlusCircle,
      link: "/manager/add-destination",
      color: "orange",
    },
    {
      title: "My Destinations",
      description: "View and manage all your submitted destinations.",
      icon: ClipboardList,
      link: "/manager/my-destinations",
      color: "blue",
    },
  ];

  return (
    <div className="min-h-screen bg-orange-50/40">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 border-b border-orange-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/OdishaYatra.png"
              alt="Odisha Yatra"
              className="h-11 w-11 rounded-full object-cover"
            />
            <h1 className="text-xl font-extrabold text-slate-800">
              Odisha <span className="text-orange-500">Yatra</span>
            </h1>
          </Link>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-red-100 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* Welcome */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 p-7 text-white shadow-lg shadow-orange-100 sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium">
              <LayoutDashboard size={16} />
              Manager Workspace
            </span>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Welcome, {destinationManager?.contactName || destinationManager?.name || "Manager"}!
            </h2>

            <p className="mt-4 leading-7 text-orange-50">
              Manage your tourism destinations, submit new places and
              track their approval status from one place.
            </p>

            <Link
              to="/manager/add-destination"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-orange-600 shadow transition hover:-translate-y-1 hover:shadow-lg"
            >
              <PlusCircle size={19} />
              Add New Destination
              <ArrowRight size={18} />
            </Link>
          </div>

          <MapPin
            size={190}
            className="absolute -bottom-10 -right-8 hidden rotate-12 text-white/15 sm:block"
          />
        </section>

        {/* Dashboard heading */}
        <div className="mb-6 mt-12">
          <h2 className="text-2xl font-extrabold text-slate-800">
            Manage Your Destinations
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Choose an action to continue.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                key={feature.title}
                to={feature.link}
                className="group rounded-2xl border border-orange-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-2xl bg-orange-50 p-4 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={29} />
                  </div>

                  <ArrowRight
                    size={22}
                    className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-orange-500"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Account information */}
        <section className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <UserCircle className="text-orange-500" size={27} />
            <h3 className="text-lg font-bold text-slate-800">
              Account Information
            </h3>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Business / Organization
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {destinationManager?.name || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Contact Person
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {destinationManager?.contactName || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Email
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {destinationManager?.email || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Phone
              </p>
              <p className="mt-1 font-semibold text-slate-700">
                {destinationManager?.phone || "—"}
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-12 pb-5 text-center text-sm text-slate-400">
          © 2026 Odisha Yatra · Destination Manager Portal
        </footer>
      </main>
    </div>
  );
}
