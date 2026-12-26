
import { Heart, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function PlaceCard({ place }) {
  const { favourites, toggleFavourite } = useFavourites();

  const saved = favourites.includes(place.id);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Destination image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={place.image}
          alt={place.imageAlt || place.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80";
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Category tag */}
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-orange-600 shadow">
          {place.tag}
        </span>

        {/* Favourite button */}
        <button
          onClick={() => toggleFavourite(place.id)}
          aria-label={saved ? "Remove from saved places" : "Save place"}
          className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white shadow transition hover:scale-110 ${
            saved ? "text-red-500" : "text-slate-600"
          }`}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Destination details */}
      <div className="p-5">

        {/* Category and district */}
        <div className="mb-3 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold text-orange-600">
            {place.category}
          </span>

          <span className="flex items-center gap-1">
            <MapPin size={14} />
            {place.district}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-slate-800">
          {place.name}
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {place.description}
        </p>

        {/* Explore link */}
        <Link
          to={`/places/${place.id}`}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-orange-600 transition hover:gap-3"
        >
          Explore Destination
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </article>
  );
}
