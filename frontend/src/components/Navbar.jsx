
import { useState } from "react";
import { Link, NavLink,useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Heart,
  UserCircle,
  LogOut,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function Navbar({ admin = false }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
const {
  user,
  destinationManager,
  loading,
  handleUserLogout,
  handleDestinationManagerLogout,
} = useAuth();
  // Replace this filename with your actual photo filename.
  const developerPhoto = "/Chandan.jpg";

  const links = admin
    ? [
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/places", label: "Manage Places" },
        { to: "/admin/visitors", label: "Visitors" },
        { to: "/admin/popular", label: "Popular Places" },
      ]
    : [
        { to: "/", label: "Home", end: true },
        { to: "/explore", label: "Explore" },
        { to: "/about", label: "About" },
      ];

  const navStyle = ({ isActive }) =>
    `relative py-2 text-sm font-semibold transition-colors duration-200
    hover:text-orange-500
    ${
      isActive
        ? "text-orange-500"
        : "text-slate-700"
    }`;
const handleLogout = async () => {
  try {
    if (destinationManager) {
      await handleDestinationManagerLogout();
    } else if (user) {
      await handleUserLogout();
    }

    setOpen(false);
    navigate("/");
  } catch (error) {
    console.error(
      "Logout failed:",
      error.response?.data || error.message
    );
  }
};
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <img
            src="/OdishaYatra.png"
            alt="Odisha Yatra"
            className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
          />

          <span className="text-lg font-extrabold tracking-tight text-slate-800 sm:text-xl">
            Odisha
            <span className="text-orange-500"> Yatra</span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-slate-700 transition hover:bg-orange-50 hover:text-orange-500 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Navigation */}
        <nav
          className={`
            ${
              open ? "flex" : "hidden"
            }
            absolute left-0 top-full w-full flex-col gap-4
            border-b border-slate-100 bg-white p-5 shadow-lg
            md:static md:flex md:w-auto md:flex-row
            md:items-center md:gap-6 md:border-0
            md:bg-transparent md:p-0 md:shadow-none
          `}
        >

          {/* Navigation Links */}
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              className={navStyle}
            >
              {link.label}
            </NavLink>
          ))}

          {/* Saved Places */}
          {!admin && (
            <Link
              to="/favourites"
              onClick={closeMenu}
              className="flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-orange-500"
            >
              <Heart size={17} />
              Saved Places
            </Link>
          )}

          {/* Authentication Actions */}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 md:border-0 md:pt-0">

            {loading ? (
              <div className="h-9 w-9 animate-pulse rounded-full bg-slate-200" />
            ) : user || destinationManager ? (
              <>
                {/* Logged-in Profile */}
                <Link
                  to={
                    destinationManager
                      ? "/manager/profile"
                      : "/profile"
                  }
                  onClick={closeMenu}
                  title="My Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-orange-400 text-orange-500 transition hover:border-orange-600 hover:bg-orange-50"
                >
                  <UserCircle size={27} />
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Login */}
                <Link
                  to={admin ? "/" : "/login/visitor"}
                  onClick={closeMenu}
                  className="rounded-xl border border-orange-500 px-5 py-2.5 text-center text-sm font-bold text-orange-500 transition duration-200 hover:bg-orange-50"
                >
                  {admin ? "Exit Admin Preview" : "Login"}
                </Link>

                {/* Get Started */}
                {!admin && (
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="rounded-xl bg-orange-500 px-5 py-2.5 text-center text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
                  >
                    Get Started
                  </Link>
                )}
              </>
            )}

            {/* Permanent Developer Photo */}
            <Link
              to="/super-admin/login"
              onClick={closeMenu}
              title="About the creator"
              aria-label="About the creator of Odisha Yatra"
              className="group relative ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2.5px] border-orange-500 p-[2px] shadow-sm transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-orange-200"
            >
              <img
                src={developerPhoto}
                alt="Chandan Kumar Gouda"
                className="h-full w-full rounded-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <span className="pointer-events-none absolute -bottom-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white shadow-lg group-hover:block">
                Creator
              </span>
            </Link>

          </div>
        </nav>
      </div>
    </header>
  );
}
