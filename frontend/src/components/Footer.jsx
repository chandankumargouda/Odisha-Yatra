
import { Link } from "react-router-dom";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/OdishaYatra.png"
              alt="Odisha Yatra"
              className="h-11 w-11 rounded-full object-cover"
            />

            <span className="text-xl font-extrabold">
              Odisha <span className="text-orange-400">Yatra</span>
            </span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            A simple way to discover the culture, heritage and
            natural beauty of Odisha.
          </p>
        </div>

        {/* Explore links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Explore</h3>

          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/explore" className="hover:text-orange-400">
              All Destinations
            </Link>

            <Link to="/favourites" className="hover:text-orange-400">
              Saved Places
            </Link>

            <Link to="/#about" className="hover:text-orange-400">
              About Odisha
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Contact</h3>

          <div className="flex flex-col gap-4 text-sm text-slate-400">
            <p className="flex items-center gap-3">
              <MapPin size={17} className="text-orange-400" />
              Odisha, India
            </p>

            <p className="flex items-center gap-3">
              <Mail size={17} className="text-orange-400" />
              <a href="mailto:hello@odishayatra.example" className="hover:text-orange-400">
                chandankumargouda514@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
     
<div className="border-t border-slate-700/70 py-6">
  <p className="text-center text-sm text-slate-400">
    © 2026 Odisha Yatra. All rights reserved.
  </p>

  <div className="mt-5 flex flex-col items-center gap-1">
    <span className="text-3xl font-black tracking-tight text-orange-500 transition-transform duration-300 hover:scale-110">
      CKG.
    </span>

    <h3 className="text-sm font-bold tracking-[0.18em] text-white">
      CHANDAN KUMAR GOUDA
    </h3>

    <p className="text-[10px] font-medium tracking-[0.15em] text-slate-400">
      INDEPENDENT DEVELOPER · ODISHA, INDIA
    </p>
  </div>
</div>


    </footer>
  );
}
