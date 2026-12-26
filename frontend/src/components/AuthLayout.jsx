
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, ArrowLeft } from "lucide-react";
import axios from "axios";
import { forwardRef } from "react";

export const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/auth",
  withCredentials: true,
});

export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-50">
      {/* Left tourism image */}
      <section
        className="relative hidden lg:flex min-h-screen flex-col justify-between overflow-hidden bg-cover bg-center p-12 text-white"
        style={{
          backgroundImage:
            "url('https://commons.wikimedia.org/wiki/Special:FilePath/Shanti_Stupa_(Peace_Pagoda)_at_Dhauligiri,_Odisha,_India.jpg?width=1600')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-black/75" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <div className="grid h-13 w-13 place-items-center rounded-xl ">
            <img
            src="/OdishaYatra.png"
            alt="Odisha Yatra"
            className="h-11 w-11 rounded-full object-cover"
          />
          </div>

          <div>
            <h2 className="text-xl font-bold">Odisha Yatra</h2>
            <p className="text-xs text-white/75">
              Explore. Experience. Remember.
            </p>
          </div>
        </Link>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <MapPin size={15} />
            Discover Incredible Odisha
          </span>

          <h1 className="mt-7 text-5xl font-extrabold leading-tight xl:text-6xl">
            Every destination
            <br />
            has a <span className="text-orange-300">story.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-white/85">
            From ancient temples and golden beaches to peaceful waterfalls
            and green landscapes, discover the beauty of Odisha with us.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-orange-500 px-6 py-3 font-semibold transition hover:bg-orange-600"
          >
            Explore destinations <ArrowRight size={18} />
          </Link>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3 text-xs text-white/80">
          <span>30 Districts</span>
          <span>•</span>
          <span>Countless Experiences</span>
          <span>•</span>
          <span>One Odisha</span>
        </div>
      </section>

      {/* Right form section */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-lg">
          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-2 text-xl font-extrabold text-orange-500 lg:hidden"
          >
            <img
            src="/OdishaYatra.png"
            alt="Odisha Yatra"
          />
             Odisha Yatra
          </Link>

          {children}
        </div>
      </section>
    </main>
  );
}

export function AuthHeading({ title, subtitle }) {
  return (
    <div className="mb-7 text-center">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>
    </div>
  );
}

export function RoleSwitch({ active, mode }) {
  const visitorPath =
    mode === "register" ? "/register/visitor" : "/login/visitor";

  const managerPath =
    mode === "register" ? "/register/manager" : "/login/manager";

  return (
    <div className="mb-7 flex items-center justify-center gap-3 rounded-xl bg-slate-100 p-3 text-sm">
      <Link
        to={visitorPath}
        className={`font-semibold transition ${
          active === "visitor"
            ? "text-orange-600"
            : "text-slate-600 hover:text-orange-500"
        }`}
      >
        Visitor
      </Link>

      <span className="text-slate-300">•</span>

      <Link
        to={managerPath}
        className={`font-semibold transition ${
          active === "manager"
            ? "text-orange-600"
            : "text-slate-600 hover:text-orange-500"
        }`}
      >
        Destination Manager
      </Link>
    </div>
  );
}

export function AuthError({ message }) {
  if (!message) return null;

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
    </div>
  );
}

export const AuthInput = forwardRef(
  ({ icon: Icon, label, ...props }, ref) => {
    return (
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          {label}
        </label>

        <div className="flex h-12 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 transition focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100">
          {Icon && (
            <Icon size={18} className="shrink-0 text-slate-400" />
          )}

          <input
            ref={ref}
            {...props}
            className="h-full w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>
    );
  }
);


export function AuthFooter({ children }) {
  return (
    <>
      <div className="mt-7 text-center text-sm text-slate-500">
        {children}
      </div>

      <Link
        to="/"
        className="mt-7 flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-orange-600"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </>
  );
}
