import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpFromLine,
  MapPin,
  ImagePlus,
  X,
  LoaderCircle,
  CheckCircle2,
  Compass,
  FileText,
  History,
  Clock,
  Tag,
} from "lucide-react";

import { uploadImage } from "../../utils/uploadImage";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const initialForm = {
  name: "",
  district: "",
  category: "",
  tag: "",
  description: "",
  longDescription: "",
  history: "",
  localInfo: "",
  bestTime: "",
  imageAlt: "",
  searchKeywords: "",
};

const districts = [
  "Angul",
  "Balangir",
  "Balasore",
  "Bargarh",
  "Bhadrak",
  "Boudh",
  "Cuttack",
  "Deogarh",
  "Dhenkanal",
  "Gajapati",
  "Ganjam",
  "Jagatsinghpur",
  "Jajpur",
  "Jharsuguda",
  "Kalahandi",
  "Kandhamal",
  "Kendrapara",
  "Kendujhar",
  "Khordha",
  "Koraput",
  "Malkangiri",
  "Mayurbhanj",
  "Nabarangpur",
  "Nayagarh",
  "Nuapada",
  "Puri",
  "Rayagada",
  "Sambalpur",
  "Subarnapur",
  "Sundargarh",
];

const categories = [
  "Temple",
  "Heritage",
  "Beach",
  "Waterfall",
  "Picnic Spot",
  "Hill Station",
  "Park",
  "Nature",
  "Other",
];

export default function AddDestination() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage({
        type: "error",
        text: "Please select a valid image file.",
      });
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage({
        type: "error",
        text: "Image size must be less than 5 MB.",
      });
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
    setMessage({ type: "", text: "" });
  };

  const removeImage = () => {
    setSelectedFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!selectedFile) {
      setMessage({
        type: "error",
        text: "Please upload a destination image.",
      });
      return;
    }

    try {
      setLoading(true);

      // 1. Upload image to ImageKit
      setMessage({
        type: "info",
        text: "Uploading destination image...",
      });

      const uploadedImage = await uploadImage(selectedFile);

      // 2. Prepare destination data
      const destinationData = {
        ...form,
        image: uploadedImage.url,
        imageAlt: form.imageAlt.trim() || `${form.name} destination`,
      };

      // 3. Submit destination to backend
      setMessage({
        type: "info",
        text: "Submitting destination for approval...",
      });

      const response = await fetch(`${API_BASE_URL}/api/destinations/submit`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(destinationData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit destination.");
      }

      setMessage({
        type: "success",
        text: "Destination submitted successfully! Waiting for Super Admin approval.",
      });

      setForm(initialForm);
      setSelectedFile(null);

      // Redirect to Manager Dashboard
      navigate("/manager/dashboard", { replace: true });
    } catch (error) {
      console.error("Destination submission error:", error);

      setMessage({
        type: "error",
        text: error.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-500 transition hover:text-orange-600"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-600">
                <Compass size={17} />
                DESTINATION MANAGER
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Add New Destination
              </h1>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Share a beautiful place in Odisha with travellers.
              </p>
            </div>

            <span className="w-fit rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-700">
              New Submission
            </span>
          </div>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <MapPin size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Basic Information
                </h2>
                <p className="text-sm text-slate-500">
                  Tell us about the destination.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Destination Name *</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Barehipani Waterfall"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>District *</label>
                <select
                  required
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select district</option>
                  {districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Category *</label>
                <select
                  required
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <Tag size={15} />
                    Destination Tag
                  </span>
                </label>
                <input
                  name="tag"
                  value={form.tag}
                  onChange={handleChange}
                  placeholder="e.g. Popular, Hidden Gem, Historical"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Short Description *</label>
                <textarea
                  required
                  rows={3}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Write a short introduction about this destination..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Detailed Description</label>
                <textarea
                  rows={5}
                  name="longDescription"
                  value={form.longDescription}
                  onChange={handleChange}
                  placeholder="Describe the destination, its attractions and what visitors can experience..."
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          {/* Image Upload */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <ImagePlus size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Destination Image
                </h2>
                <p className="text-sm text-slate-500">
                  Upload a beautiful photograph of the place.
                </p>
              </div>
            </div>

            <label
              htmlFor="destination-image"
              className="group flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center transition-all duration-300 hover:border-orange-400 hover:bg-orange-50/50"
            >
              <div className="mb-3 rounded-full bg-orange-100 p-4 text-orange-600 transition-transform duration-300 group-hover:scale-110">
                <ArrowUpFromLine size={27} />
              </div>

              <p className="font-semibold text-slate-800">
                Click to upload destination image
              </p>

              <p className="mt-2 text-xs text-slate-500">
                PNG, JPG, WEBP · Maximum 5 MB
              </p>

              <input
                id="destination-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {preview && (
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-200">
                <img
                  src={preview}
                  alt="Destination preview"
                  className="h-64 w-full object-cover sm:h-80"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-700 shadow-md transition hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove selected image"
                >
                  <X size={19} />
                </button>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="truncate text-sm font-semibold text-white">
                    {selectedFile?.name}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5">
              <label className={labelClass}>Image Description (Alt Text)</label>
              <input
                name="imageAlt"
                value={form.imageAlt}
                onChange={handleChange}
                placeholder="Describe what is visible in the photograph"
                className={inputClass}
              />
            </div>
          </section>

          {/* Additional Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <FileText size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Additional Information
                </h2>
                <p className="text-sm text-slate-500">
                  Help visitors understand the destination better.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <History size={15} />
                    History
                  </span>
                </label>
                <textarea
                  rows={4}
                  name="history"
                  value={form.history}
                  onChange={handleChange}
                  placeholder="Share the historical background..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Local Information</label>
                <textarea
                  rows={4}
                  name="localInfo"
                  value={form.localInfo}
                  onChange={handleChange}
                  placeholder="Nearby facilities, transport, local attractions and visitor information..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={15} />
                    Best Time to Visit
                  </span>
                </label>
                <input
                  name="bestTime"
                  value={form.bestTime}
                  onChange={handleChange}
                  placeholder="e.g. October to March"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Search Keywords</label>
                <input
                  name="searchKeywords"
                  value={form.searchKeywords}
                  onChange={handleChange}
                  placeholder="waterfall, nature, tourism, mayurbhanj"
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-400">
                  Separate keywords using commas.
                </p>
              </div>
            </div>
          </section>

          {/* Feedback */}
          {message.text && (
            <div
              className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                message.type === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : message.type === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-orange-200 bg-orange-50 text-orange-700"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle2 size={19} className="shrink-0" />
              ) : (
                <FileText size={19} className="shrink-0" />
              )}
              {message.text}
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff6900] px-8 py-3 font-bold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Submit Destination
                  <ArrowUpFromLine size={18} />
                </>
              )}
            </button>
          </div>

          <p className="pb-4 text-center text-xs text-slate-400">
            Your destination will be visible to visitors after Super Admin
            approval.
          </p>
        </form>
      </div>
    </div>
  );
}
