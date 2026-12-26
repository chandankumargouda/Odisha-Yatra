
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Heart,
  Clock,
  Compass,
  Camera,
  Landmark,
  Navigation,
  Info,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { places } from "../data/places";
import { useFavourites } from "../context/FavouritesContext";

export default function PlaceDetails() {
  const { id } = useParams();

  const place = places.find((item) => item.id === id);

  const { favourites, toggleFavourite } = useFavourites();

  if (!place) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <Compass size={55} className="text-orange-500" />
          <h1 className="mt-5 text-3xl font-bold text-gray-900">
            Destination Not Found
          </h1>
          <p className="mt-3 text-gray-500">
            Sorry, we couldn't find the destination you're looking for.
          </p>
          <Link
            to="/explore"
            className="mt-6 rounded-lg bg-orange-500 px-6 py-3 text-white font-semibold"
          >
            Explore Other Places
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isFavourite = favourites.includes(place.id);

  const mapQuery = `${place.name}, ${place.district}, Odisha, India`;

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    mapQuery
  )}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-7">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-orange-600 transition"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
      </div>

      {/* Destination Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-6">
        <div className="relative h-[350px] sm:h-[450px] lg:h-[520px] overflow-hidden rounded-3xl bg-gray-900">
          <img
            src={place.image}
            alt={place.imageAlt || place.name}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <span className="inline-flex items-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
              {place.tag || place.category}
            </span>

            <h1 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-bold text-white">
              {place.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-gray-200">
              <span className="flex items-center gap-2">
                <MapPin size={18} className="text-orange-400" />
                {place.district}, Odisha
              </span>

              <span className="flex items-center gap-2">
                <Landmark size={18} className="text-orange-400" />
                {place.category}
              </span>
            </div>
          </div>

          {/* Favourite Button */}
          <button
            onClick={() => toggleFavourite(place.id)}
            aria-label={
              isFavourite ? "Remove from favourites" : "Add to favourites"
            }
            className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            <Heart
              size={23}
              className={
                isFavourite
                  ? "fill-red-500 text-red-500"
                  : "text-gray-700"
              }
            />
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">

          {/* Left: Destination Information */}
          <div className="lg:col-span-2 space-y-9">

            {/* Overview */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Compass size={24} />
                </div>

                <div>
                  <p className="text-sm text-orange-600 font-semibold">
                    Discover the destination
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Overview
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-gray-600 leading-8">
                {place.longDescription || place.description}
              </p>

              {place.localInfo && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    Local Significance
                  </h3>
                  <p className="mt-3 text-gray-600 leading-8">
                    {place.localInfo}
                  </p>
                </div>
              )}

              {place.history && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    Historical Background
                  </h3>
                  <p className="mt-3 text-gray-600 leading-8">
                    {place.history}
                  </p>
                </div>
              )}
            </section>

            {/* Historical / Local Information */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Landmark size={23} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  History & Heritage
                </h3>

                <p className="mt-3 text-sm text-gray-600 leading-7">
                  {place.history ||
                    place.longDescription ||
                    "Discover the cultural and historical importance of this destination."}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                  <MapPin size={23} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  Local Experience
                </h3>

                <p className="mt-3 text-sm text-gray-600 leading-7">
                  {place.localInfo ||
                    `Explore the surroundings of ${place.name} in ${place.district}, Odisha. Discover the local atmosphere, culture and nearby attractions.`}
                </p>
              </div>
            </section>

            {/* Best Time */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <CalendarDays size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Best Time to Visit
                  </h2>
                  <p className="text-sm text-gray-500">
                    Plan your trip at the right time
                  </p>
                </div>
              </div>

              <p className="mt-5 text-gray-700 font-medium">
                {place.bestTime || "Check local weather before planning your visit."}
              </p>
            </section>

            {/* Highlights */}
            {place.highlights?.length > 0 && (
              <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  Destination Highlights
                </h2>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {place.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-gray-600"
                    >
                      <span className="w-2 h-2 rounded-full bg-orange-500" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right: Location Sidebar */}
          <aside className="space-y-6">

            {/* Map */}
            <section className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="p-6">
                <span className="text-sm font-semibold text-orange-600">
                  FIND YOUR WAY
                </span>

                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  Real Location
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {place.name}, {place.district}, Odisha, India
                </p>
              </div>

              <div className="h-[270px] bg-gray-100">
                <iframe
                  title={`Map showing ${place.name}`}
                  src={mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-5">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-orange-500 py-3.5 text-white font-semibold hover:bg-orange-600 transition"
                >
                  <Navigation size={18} />
                  Get Directions
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </section>

            {/* Quick Information */}
            <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Quick Information
              </h2>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="text-orange-500 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">District</p>
                    <p className="font-semibold text-gray-900">
                      {place.district}, Odisha
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Landmark className="text-orange-500 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-semibold text-gray-900">
                      {place.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays className="text-orange-500 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Best Time</p>
                    <p className="font-semibold text-gray-900">
                      {place.bestTime || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Camera className="text-orange-500 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Destination</p>
                    <p className="font-semibold text-gray-900">
                      {place.name}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Travel Tip */}
            <section className="rounded-2xl bg-orange-50 border border-orange-100 p-6">
              <div className="flex items-center gap-2 text-orange-700">
                <Info size={20} />
                <h3 className="font-bold">Travel Tip</h3>
              </div>

              <p className="mt-3 text-sm text-gray-700 leading-7">
                Check local travel conditions, entry timings and
                available facilities before visiting this destination.
                Plan your journey in advance for a better experience.
              </p>
            </section>
          </aside>
        </div>

        {/* Bottom CTA */}
        <section className="mt-12 rounded-3xl bg-gray-950 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to Explore {place.name}?
            </h2>
            <p className="mt-3 text-gray-300">
              Save this destination and start planning your Odisha journey.
            </p>
          </div>

          <button
            onClick={() => toggleFavourite(place.id)}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-7 py-4 font-semibold hover:bg-orange-600 transition"
          >
            <Heart
              size={19}
              className={isFavourite ? "fill-white" : ""}
            />
            {isFavourite ? "Saved to Favourites" : "Add to Favourites"}
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
