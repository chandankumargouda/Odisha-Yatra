
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  PlusCircle,
  MapPin,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

import { getMyDestinations } from "../../services/destination.api";

const statusConfig = {
  pending: {
    label: "Pending Review",
    icon: Clock,
    style: "bg-amber-50 text-amber-700 border-amber-200",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle,
    style: "bg-green-50 text-green-700 border-green-200",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    style: "bg-red-50 text-red-700 border-red-200",
  },
};

export default function MyDestinations() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchDestinations = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getMyDestinations();

      const destinationList =
        data.places ||
        data.destinations ||
        data.data?.places ||
        [];

      setPlaces(Array.isArray(destinationList) ? destinationList : []);
    } catch (err) {
      console.error("Failed to fetch destinations:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your destinations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

  const filteredPlaces =
    filter === "all"
      ? places
      : places.filter(
          (place) => place.status?.toLowerCase() === filter
        );

  const counts = {
    all: places.length,
    pending: places.filter((p) => p.status === "pending").length,
    approved: places.filter((p) => p.status === "approved").length,
    rejected: places.filter((p) => p.status === "rejected").length,
  };

  const filters = [
    { value: "all", label: "All", count: counts.all },
    { value: "pending", label: "Pending", count: counts.pending },
    { value: "approved", label: "Approved", count: counts.approved },
    { value: "rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="min-h-screen bg-orange-50/40">

      {/* Header */}
      <header className="border-b border-orange-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to="/manager/dashboard" className="flex items-center gap-3">
            <img
              src="/OdishaYatra.png"
              alt="Odisha Yatra"
              className="h-10 w-10 rounded-full object-cover"
            />
            <h1 className="text-xl font-extrabold text-slate-800">
              Odisha <span className="text-orange-500">Yatra</span>
            </h1>
          </Link>

          <Link
            to="/manager/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-600"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* Page heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-orange-500">
              Manager Workspace
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
              My Destinations
            </h2>
            <p className="mt-2 text-slate-500">
              Track and manage all your submitted destinations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchDestinations}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-600 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/manager/add-destination"
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-md shadow-orange-100 transition hover:-translate-y-0.5 hover:bg-orange-600"
            >
              <PlusCircle size={18} />
              Add Destination
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {filters.map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                filter === item.value
                  ? "border-orange-400 ring-2 ring-orange-100"
                  : "border-slate-100"
              }`}
            >
              <p className="text-sm font-medium text-slate-500">
                {item.label} Destinations
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-800">
                {loading ? "—" : item.count}
              </p>
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-7 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Destination list */}
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">
              {filter === "all"
                ? "All Submissions"
                : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Submissions`}
            </h3>
            <span className="text-sm text-slate-500">
              {filteredPlaces.length} results
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <div className="h-11 w-11 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
            </div>
          ) : filteredPlaces.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-5 py-16 text-center">
              <MapPin size={45} className="mx-auto text-orange-300" />

              <h3 className="mt-4 text-xl font-bold text-slate-800">
                No destinations found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {filter === "all"
                  ? "You haven't submitted any destinations yet."
                  : `You don't have any ${filter} destinations.`}
              </p>

              {filter === "all" && (
                <Link
                  to="/manager/add-destination"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600"
                >
                  <PlusCircle size={18} />
                  Submit Your First Destination
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredPlaces.map((place) => {
                const status =
                  statusConfig[place.status?.toLowerCase()] ||
                  statusConfig.pending;

                const StatusIcon = status.icon;

                return (
                  <article
                    key={place._id || place.id}
                    className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden bg-orange-50">
                      {place.image ? (
                        <img
                          src={place.image}
                          alt={place.imageAlt || place.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <MapPin size={45} className="text-orange-300" />
                        </div>
                      )}

                      <span
                        className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold ${status.style}`}
                      >
                        <StatusIcon size={15} />
                        {status.label}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-orange-500">
                        {place.category || "Destination"}
                      </div>

                      <h3 className="mt-2 text-xl font-bold text-slate-800">
                        {place.name}
                      </h3>

                      <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin size={15} className="text-orange-500" />
                        {place.district || "Odisha"}
                      </p>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                        {place.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
                        <CalendarDays size={15} />
                        Submitted{" "}
                        {place.createdAt
                          ? new Date(place.createdAt).toLocaleDateString()
                          : "Recently"}
                      </div>

                      {/* Rejection reason */}
                      {place.status === "rejected" && place.rejectionReason && (
                        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3">
                          <p className="text-xs font-bold text-red-700">
                            Reason for rejection
                          </p>
                          <p className="mt-1 text-sm leading-5 text-red-600">
                            {place.rejectionReason}
                          </p>
                        </div>
                      )}

                      {place.status === "approved" && (
                        <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                          Your destination is approved and can be displayed on Odisha Yatra.
                        </div>
                      )}

                      {place.status === "pending" && (
                        <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-700">
                          Your destination is waiting for Super Admin review.
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
