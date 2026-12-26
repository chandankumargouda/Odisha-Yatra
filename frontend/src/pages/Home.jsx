import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Compass,
  Mountain,
  Waves,
  Landmark,
  Trees,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PlaceCard from "../components/PlaceCard";
import SectionHeading from "../components/SectionHeading";
import { places } from "../data/places";
import { useEffect, useState } from "react";
const slides = [
  {
    name: "Konark Sun Temple",
    type: "Famous Temple",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Sun_Temple_at_Konark.jpg",
  },
  {
    name: "Daringbadi",
    type: "Beautiful Hills",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=85",
  },
  {
    name: "Puri Beach",
    type: "Golden Beach",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85",
  },
  {
    name: "Dhauli Shanti Stupa",
    type: "Historical Destination",
    image:
      "https://budgetindianvacations.wordpress.com/wp-content/uploads/2015/04/shanti-stupa-at-dhauli-giri.jpg",
  },
  {
    name: "Chilika Lake",
    type: "Nature and Picnic Spot",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85",
  },
];


const categories = [
  {
    name: "Heritage",
    description: "Discover Odisha's history and temples",
    icon: Landmark,
    color: "bg-orange-100 text-orange-600",
  },
  {
    name: "Beach",
    description: "Relax beside beautiful coastlines",
    icon: Waves,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Nature",
    description: "Explore forests, lakes and waterfalls",
    icon: Trees,
    color: "bg-green-100 text-green-600",
  },
  {
    name: "Hill Station",
    description: "Experience beautiful hills and valleys",
    icon: Mountain,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function Home() {
    const [currentSlide, setCurrentSlide] = useState(0);
const [previousSlide, setPreviousSlide] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((current) => {
      const next = (current + 1) % slides.length;
      setPreviousSlide(current);
      return next;
    });
  }, 5000);

  return () => clearInterval(interval);
}, []);
  const featuredPlaces = places.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}

      <section className="relative min-h-[620px] flex items-center overflow-hidden bg-gray-900">
        {/* Previous background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${slides[previousSlide].image}")`,
          }}
        />

        {/* New background image slides in from right */}
        <div
          key={currentSlide}
          className="absolute inset-0 bg-cover bg-center animate-[slideIn]"
          style={{
            backgroundImage: `url("${slides[currentSlide].image}")`,
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24">
          <div className="max-w-3xl text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur-sm">
              <Sparkles size={16} className="text-yellow-300" />
              Explore the beauty of Odisha
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              Discover Odisha,
              <span className="block text-orange-400">
                One Journey at a Time.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-gray-200 leading-relaxed">
              From ancient temples and golden beaches to breathtaking waterfalls
              and peaceful hill stations, discover the hidden beauty of Odisha
              with Odisha Yatra.
            </p>

            {/* Current destination name */}
            <div className="mt-5 text-sm text-orange-300 font-medium">
              <MapPin size={16} className="inline mr-1" />
              {slides[currentSlide].name} — {slides[currentSlide].type}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-3.5 font-semibold text-white hover:bg-orange-600 transition"
              >
                Explore Destinations
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="rounded-lg border border-white px-7 py-3.5 font-semibold text-white hover:bg-white hover:text-gray-900 transition"
              >
                Join Odisha Yatra
              </Link>
            </div>

            {/* Slider indicators */}
            <div className="flex gap-2 mt-10">
              {slides.map((slide, index) => (
                <button
                  key={slide.name}
                  onClick={() => {
                    setPreviousSlide(currentSlide);
                    setCurrentSlide(index);
                  }}
                  aria-label={`Show ${slide.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-10 bg-orange-500"
                      : "w-5 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Explore By Category"
            description="Find the perfect destination for your next adventure."
            centered
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  to={`/explore?category=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-gray-200 p-7 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${category.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {category.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-orange-600 font-semibold text-sm">
                    Explore
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
            <SectionHeading
              title="Popular Destinations"
              description="Explore some of the most beautiful places in Odisha."
            />

            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition"
            >
              View All Places
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>

      {/* About Odisha Yatra */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=700&q=80"
              alt="Odisha temple architecture"
              className="w-full h-64 object-cover rounded-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"
              alt="Beautiful natural landscape"
              className="w-full h-64 object-cover rounded-2xl mt-10"
            />
          </div>

          <div>
            <span className="text-orange-600 font-semibold tracking-wider uppercase text-sm">
              About Us
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Your Travel Companion to Explore Odisha
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Odisha Yatra is a tourism platform designed to help visitors
              discover popular and lesser-known destinations across Odisha. Find
              information about tourist places, explore destinations by category
              and plan your next journey.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our goal is to make discovering Odisha easier while helping local
              destination managers share the beauty of their places with
              travellers.
            </p>

            <Link
              to="/explore"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 transition"
            >
              Discover More
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gray-900 px-8 py-14 sm:px-14 text-center text-white">
          <Compass size={40} className="mx-auto text-orange-400" />

          <h2 className="mt-5 text-3xl sm:text-4xl font-bold">
            Ready for Your Next Adventure?
          </h2>

          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Start exploring Odisha's temples, beaches, hills and natural
            wonders. Your next memorable journey begins here.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-3.5 font-semibold hover:bg-orange-600 transition"
          >
            Explore Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
