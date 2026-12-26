
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";

export default function ManageDestinations() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8faf7] p-6">
      <button
        onClick={() => navigate("/super-admin/dashboard")}
        className="mb-6 flex items-center gap-2 text-green-700 font-semibold"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <MapPin size={30} className="text-green-700" />
          <h1 className="text-2xl font-bold text-gray-800">
            Manage Destinations
          </h1>
        </div>

        <p className="mt-3 text-gray-500">
          View and manage all destinations available on Odisha Yatra.
        </p>
      </div>
    </div>
  );
}
