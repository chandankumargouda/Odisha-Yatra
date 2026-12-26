
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Fingerprint,
  MapPin,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

import { useSuperAdmin } from "../../hooks/useSuperAdmin";
export default function SuperAdminLogin() {
  const navigate = useNavigate();
  const { handleSuperAdminLogin } = useSuperAdmin();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    await handleSuperAdminLogin(form);
    navigate("/super-admin/dashboard");
  } catch (err) {
    setError(
      err.response?.data?.message ||
        "Unable to login. Please check your credentials."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#f8fafc] lg:grid lg:grid-cols-2">

      {/* LEFT BRANDING SECTION */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#172b32] lg:flex lg:flex-col lg:justify-between">

        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#10272e] via-[#1d393d] to-[#46311f]" />

        <div className="absolute -left-32 top-40 h-96 w-96 rounded-full border border-orange-300/10" />
        <div className="absolute -left-20 top-52 h-72 w-72 rounded-full border border-orange-300/10" />
        <div className="absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full border border-orange-300/10" />

        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">

          {/* Branding */}
          <Link to="/" className="flex w-fit items-center gap-3">
            <img
              src="/OdishaYatra.png"
              alt="Odisha Yatra"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <h2 className="text-2xl font-extrabold text-white">
                Odisha <span className="text-orange-400">Yatra</span>
              </h2>
              <p className="text-xs tracking-wide text-slate-300">
                Explore. Experience. Remember.
              </p>
            </div>
          </Link>

          {/* Main Content */}
          <div className="my-12 max-w-xl">

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-400/10 px-4 py-2 text-sm font-medium text-orange-200">
              <ShieldCheck size={17} />
              Secure Administration Portal
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white xl:text-5xl">
              Behind every
              <br />
              great journey,
              <br />
              there is a
              <span className="text-orange-400"> vision.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
              Manage destinations, review submissions and help
              travellers discover the cultural beauty and natural
              treasures of Odisha.
            </p>

            {/* Admin features */}
            <div className="mt-10 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:border-orange-400/40 hover:bg-white/10">
                <Fingerprint className="mb-3 text-orange-400" size={25} />
                <h3 className="font-semibold text-white">
                  Secure Access
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Dedicated administrator authentication.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:border-orange-400/40 hover:bg-white/10">
                <MapPin className="mb-3 text-orange-400" size={25} />
                <h3 className="font-semibold text-white">
                  Manage Odisha
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Review and manage tourism destinations.
                </p>
              </div>

            </div>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-slate-400">
              Odisha Yatra Administration
            </p>
            <span className="flex items-center gap-2 text-xs text-orange-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Authorized Access Only
            </span>
          </div>
        </div>
      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-20">

        <div className="w-full max-w-md">

          {/* Mobile Branding */}
          <Link
            to="/"
            className="mb-12 flex items-center justify-center gap-3 lg:hidden"
          >
            <img
              src="/OdishaYatra.png"
              alt="Odisha Yatra"
              className="h-12 w-12 rounded-full object-cover"
            />
            <h2 className="text-2xl font-extrabold text-slate-800">
              Odisha <span className="text-orange-500">Yatra</span>
            </h2>
          </Link>

          {/* Icon and heading */}
          <div className="mb-9 text-center">

            <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[25px] border border-orange-100 bg-gradient-to-br from-orange-50 to-amber-100 shadow-sm">
              <ShieldCheck
                size={39}
                strokeWidth={1.8}
                className="text-orange-600"
              />

              <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#f8fafc] bg-emerald-500">
                <Sparkles size={12} className="text-white" />
              </span>
            </div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              Administrator Access
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Welcome, Admin
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to access your Odisha Yatra control centre.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Administrator Email
              </label>

              <div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all duration-200 hover:border-orange-300 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-100">
                <Mail
                  size={19}
                  className="text-slate-400 transition group-focus-within:text-orange-500"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@odishayatra.com"
                  required
                  autoComplete="username"
                  className="w-full bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition-all duration-200 hover:border-orange-300 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-100">

                <Lock
                  size={19}
                  className="shrink-0 text-slate-400 transition group-focus-within:text-orange-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-slate-400 transition hover:text-orange-500"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#ff6900] px-6 py-4 font-bold text-white shadow-lg shadow-orange-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" />
                  Verifying Access...
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  Sign In to Admin Panel
                  <ArrowRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-8 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>
                <h3 className="text-xs font-bold text-slate-800">
                  Protected Administration Area
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  This portal is exclusively for authorized
                  Odisha Yatra administrators. Unauthorized access
                  is not permitted.
                </p>
              </div>
            </div>
          </div>

          {/* Back Home */}
          <Link
            to="/"
            className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 transition hover:text-orange-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <p className="mt-8 text-center text-xs text-slate-400">
            © 2026 Odisha Yatra · Administration Portal
          </p>

        </div>
      </section>
    </div>
  );
}
