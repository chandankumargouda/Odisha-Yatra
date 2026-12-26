import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Landmark,
  Waves,
  Trees,
  Mountain,
  X,
  Compass,
  ChevronDown,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PlaceCard from "../components/PlaceCard";
import { places } from "../data/places";
const categories = [
  {
    name: "Temple",
    label: "Temples",
    icon: Landmark,
    color: "bg-orange-100 text-orange-600",
  },
  {
    name: "Beach",
    label: "Beaches",
    icon: Waves,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Waterfall",
    label: "Waterfalls",
    icon: Trees,
    color: "bg-green-100 text-green-600",
  },
  {
    name: "Hill",
    label: "Hills & Mountains",
    icon: Mountain,
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Picnic Spot",
    label: "Picnic Spots",
    icon: Trees,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    name: "Historical Place",
    label: "Historical Places",
    icon: Landmark,
    color: "bg-amber-100 text-amber-600",
  },
  {
    name: "Dam",
    label: "Dams",
    icon: Waves,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    name: "Wildlife",
    label: "Wildlife & Nature",
    icon: Trees,
    color: "bg-lime-100 text-lime-600",
  },
];
export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedDistrict, setSelectedDistrict] = useState("All");

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All",
  );

  const districts = useMemo(() => {
    return [
      ...new Set(places.map((place) => place.district).filter(Boolean)),
    ].sort();
  }, []);

  // Change selected category and update URL
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };
  // Search and filter destinations
  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        place.name?.toLowerCase().includes(search) ||
        place.district?.toLowerCase().includes(search) ||
        place.category?.toLowerCase().includes(search) ||
        place.description?.toLowerCase().includes(search) ||
        place.tag?.toLowerCase().includes(search);

      const matchesDistrict =
        selectedDistrict === "All" ||
        place.district?.toLowerCase() === selectedDistrict.toLowerCase();

      const matchesCategory =
        selectedCategory === "All" ||
        place.category?.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesDistrict && matchesCategory;
    });
  }, [searchTerm, selectedDistrict, selectedCategory]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDistrict("All");
    setSelectedCategory("All");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Heading */}
      <section className="bg-white px-6 pt-14 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-orange-500">
              Home
            </Link>
            <span>/</span>
            <span className="text-orange-600">Explore Destinations</span>
          </div>

          <div className="max-w-3xl">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
              Discover Odisha
            </span>

            <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-gray-900">
              Explore Beautiful Places in Odisha
            </h1>

            <p className="mt-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              Discover ancient temples, peaceful beaches, beautiful hills,
              waterfalls and hidden destinations across Odisha. Find your next
              favourite place to visit.
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}

      <section className="px-4 sm:px-6 -mt-1">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* District Filter */}
              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  Select District
                </label>

                <div className="relative">
                  <MapPin
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                  />

                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-4 pl-12 pr-10 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 cursor-pointer"
                  >
                    <option value="All">All Districts</option>
                    {districts.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={19}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  Select Category
                </label>

                <div className="relative">
                  <Compass
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                  />

                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-4 pl-12 pr-10 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 cursor-pointer"
                  >
                    <option value="All">All Categories</option>
                    <option value="Temple">Temple</option>
                    <option value="Hill">Hill</option>
                    <option value="Waterfall">Waterfall</option>
                    <option value="Picnic Spot">Picnic Spot</option>
                    <option value="Historical Place">Historical Place</option>
                    <option value="Dam">Dam</option>
                    <option value="Beach">Beach</option>
                    <option value="Wildlife">Wildlife</option>
                    <option value="Other">Other</option>
                  </select>

                  <ChevronDown
                    size={19}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Destination Search */}
            <div className="mt-5">
              <label
                htmlFor="destination-search"
                className="block text-gray-900 font-semibold mb-2"
              >
                Find Your Destination
              </label>

              <div className="relative">
                <Search
                  size={21}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="destination-search"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by place name, district or destination..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-4 pl-12 pr-12 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />

                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label="Clear search"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pt-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Explore By Category
              </h2>
              <p className="mt-2 text-gray-500">
                Choose the type of destination you want to explore.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.name;

              return (
                <button
                  key={category.name}
                  onClick={() => handleCategoryChange(category.name)}
                  className={`text-left rounded-2xl border p-5 sm:p-6 transition duration-200 hover:-translate-y-1 hover:shadow-md ${
                    isActive
                      ? "border-orange-500 bg-orange-50 shadow-sm"
                      : "border-gray-200 bg-white hover:border-orange-300"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.color}`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900 text-sm sm:text-base">
                    {category.label}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm text-gray-500">
                    {category.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Destinations */}
      <section className="px-6 py-14">
        <div className="max-w-7xl mx-auto">
          {/* Results Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === "All"
                  ? "All Destinations"
                  : categories.find((item) => item.name === selectedCategory)
                      ?.label || selectedCategory}
              </h2>

              <p className="mt-2 text-gray-500">
                Showing{" "}
                <span className="font-semibold text-orange-600">
                  {filteredPlaces.length}
                </span>{" "}
                {filteredPlaces.length === 1 ? "destination" : "destinations"}
              </p>
            </div>

            {(selectedCategory !== "All" ||
              selectedDistrict !== "All" ||
              searchTerm) && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                <X size={17} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Destination Cards */}
          {filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {filteredPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 py-20 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center mx-auto">
                <Compass size={32} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                No destinations found
              </h3>

              <p className="mt-2 text-gray-500 max-w-md mx-auto">
                We couldn't find any places matching your search. Try another
                destination name or select a different category.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 rounded-lg bg-orange-500 px-6 py-3 text-white font-semibold hover:bg-orange-600 transition"
              >
                View All Destinations
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
