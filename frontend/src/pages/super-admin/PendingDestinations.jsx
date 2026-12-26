import { useEffect, useState } from "react";
import {
  getPendingPlaces,
  approvePlace,
  rejectPlace,
} from "../../services/superAdmin.api";

import {
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Mail,
  Phone,
  User,
  Image as ImageIcon,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const PendingDestinations = () => {
  const navigate = useNavigate();

  const [places, setPlaces] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const [rejectId, setRejectId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  // Fetch pending destinations
  const fetchPendingPlaces = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPendingPlaces();

      setPlaces(data.places || []);
      setCount(data.count ?? data.places?.length ?? 0);
    } catch (err) {
      console.error("Fetch pending destinations error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load pending destinations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingPlaces();
  }, []);

  // Approve destination
  const handleApprove = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this destination?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(id);

      const data = await approvePlace(id);

      setPlaces((previous) =>
        previous.filter((place) => place._id !== id)
      );

      setCount((previous) => Math.max(0, previous - 1));

      alert(data.message || "Destination approved successfully.");
    } catch (err) {
      console.error("Approve destination error:", err);

      alert(
        err.response?.data?.message ||
          "Failed to approve destination."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // Reject destination
  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }

    try {
      setActionLoading(rejectId);

      const data = await rejectPlace(
        rejectId,
        rejectionReason.trim()
      );

      setPlaces((previous) =>
        previous.filter((place) => place._id !== rejectId)
      );

      setCount((previous) => Math.max(0, previous - 1));

      setRejectId(null);
      setRejectionReason("");

      alert(data.message || "Destination rejected successfully.");
    } catch (err) {
      console.error("Reject destination error:", err);

      alert(
        err.response?.data?.message ||
          "Failed to reject destination."
      );
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <button
                onClick={() => navigate("/super-admin/dashboard")}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-600 mb-3"
              >
                <ArrowLeft size={17} />
                Back to Dashboard
              </button>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Destination Approvals
              </h1>

              <p className="text-slate-500 mt-1">
                Review and manage destination submissions from managers.
              </p>
            </div>

            <button
              onClick={fetchPendingPlaces}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-50 text-orange-700 hover:bg-orange-100 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Pending count */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-7 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
            <Clock size={25} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Awaiting your review
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              {count} Pending Destinations
            </h2>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-3">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="py-20 text-center">
            <RefreshCw
              size={32}
              className="animate-spin text-orange-500 mx-auto"
            />
            <p className="text-slate-500 mt-4">
              Loading pending destinations...
            </p>
          </div>
        ) : places.length === 0 ? (
          /* Empty state */
          <div className="bg-white border border-slate-200 rounded-2xl py-20 px-5 text-center">
            <CheckCircle
              size={48}
              className="text-green-500 mx-auto"
            />

            <h2 className="text-xl font-bold text-slate-800 mt-4">
              All caught up!
            </h2>

            <p className="text-slate-500 mt-2">
              There are no pending destination submissions right now.
            </p>
          </div>
        ) : (
          /* Destination cards */
          <div className="space-y-7">
            {places.map((place) => (
              <div
                key={place._id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
                  {/* Destination image */}
                  <div className="relative min-h-[240px] lg:min-h-full bg-slate-100">
                    {place.image ? (
                      <img
                        src={place.image}
                        alt={
                          place.imageAlt ||
                          place.name ||
                          "Destination"
                        }
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="h-full min-h-[240px] flex items-center justify-center text-slate-400">
                        <ImageIcon size={45} />
                      </div>
                    )}

                    <span className="absolute top-4 left-4 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                      Pending Review
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {place.name}
                        </h2>

                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin size={15} />
                            {place.district}, Odisha
                          </span>

                          <span className="bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full">
                            {place.category}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400">
                        Submitted:{" "}
                        {place.createdAt
                          ? new Date(
                              place.createdAt
                            ).toLocaleDateString("en-IN")
                          : "N/A"}
                      </p>
                    </div>

                    <p className="text-slate-600 text-sm leading-6 mt-5">
                      {place.description}
                    </p>

                    {/* More details */}
                    <div className="grid sm:grid-cols-2 gap-4 mt-6">
                      <div className="bg-slate-50 rounded-xl p-4">
                        <h3 className="font-semibold text-slate-800 mb-2">
                          Destination Information
                        </h3>

                        <p className="text-sm text-slate-600">
                          <strong>Tag:</strong>{" "}
                          {place.tag || "Not provided"}
                        </p>

                        <p className="text-sm text-slate-600 mt-2">
                          <strong>Best time:</strong>{" "}
                          {place.bestTime || "Not provided"}
                        </p>

                        <p className="text-sm text-slate-600 mt-2">
                          <strong>Image alt:</strong>{" "}
                          {place.imageAlt || "Not provided"}
                        </p>
                      </div>

                      <div className="bg-orange-50/70 rounded-xl p-4">
                        <h3 className="font-semibold text-slate-800 mb-3">
                          Submitted By
                        </h3>

                        {place.submittedBy ? (
                          <div className="space-y-2 text-sm text-slate-600">
                            <p className="flex items-center gap-2">
                              <User size={15} />
                              {place.submittedBy.name}
                            </p>

                            <p className="flex items-center gap-2">
                              <User size={15} />
                              {place.submittedBy.contactName ||
                                "Contact name unavailable"}
                            </p>

                            <p className="flex items-center gap-2 break-all">
                              <Mail size={15} />
                              {place.submittedBy.email || "N/A"}
                            </p>

                            <p className="flex items-center gap-2">
                              <Phone size={15} />
                              {place.submittedBy.phone || "N/A"}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-red-500">
                            Manager information unavailable.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Long description */}
                    {place.longDescription && (
                      <details className="mt-5 group">
                        <summary className="cursor-pointer text-sm font-semibold text-orange-700 hover:text-orange-800">
                          View complete destination description
                        </summary>

                        <p className="mt-3 text-sm leading-6 text-slate-600 whitespace-pre-line">
                          {place.longDescription}
                        </p>
                      </details>
                    )}

                    {/* Approval actions */}
                    <div className="flex flex-wrap gap-3 mt-7 pt-5 border-t border-slate-100">
                      <button
                        onClick={() => handleApprove(place._id)}
                        disabled={actionLoading === place._id}
                        className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-50"
                      >
                        <CheckCircle size={18} />
                        {actionLoading === place._id
                          ? "Processing..."
                          : "Approve Destination"}
                      </button>

                      <button
                        onClick={() => {
                          setRejectId(place._id);
                          setRejectionReason("");
                        }}
                        disabled={actionLoading === place._id}
                        className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-3 rounded-xl bg-red-50 text-red-700 font-semibold hover:bg-red-100 disabled:opacity-50"
                      >
                        <XCircle size={18} />
                        Reject
                      </button>
                    </div>

                    {/* Reject form */}
                    {rejectId === place._id && (
                      <div className="mt-5 p-4 rounded-xl border border-red-200 bg-red-50">
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                          Reason for rejection
                        </label>

                        <textarea
                          value={rejectionReason}
                          onChange={(e) =>
                            setRejectionReason(e.target.value)
                          }
                          rows={3}
                          placeholder="Explain why this destination is being rejected..."
                          className="w-full p-3 rounded-lg border border-slate-300 bg-white outline-none focus:ring-2 focus:ring-red-300"
                        />

                        <div className="flex flex-wrap gap-3 mt-3">
                          <button
                            onClick={handleReject}
                            disabled={actionLoading === place._id}
                            className="px-5 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50"
                          >
                            {actionLoading === place._id
                              ? "Processing..."
                              : "Confirm Rejection"}
                          </button>

                          <button
                            onClick={() => {
                              setRejectId(null);
                              setRejectionReason("");
                            }}
                            className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default PendingDestinations;