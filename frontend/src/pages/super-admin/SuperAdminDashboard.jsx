
import { useEffect, useState } from "react";
import { useNavigate, NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  MapPin,
  Clock,
  Users,
  Heart,
  CheckCircle2,
  TrendingUp,
  Menu,
  ShieldCheck,
  X,
  LogOut,
  Bell,
  ArrowUpRight,
  ChevronRight,
  Compass,
  Leaf,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

import { places as staticPlaces } from "../../data/places";

import {
  getPendingPlaces,
  getVisitorCount,
  getFavoriteStats,
  getPopularPlaces,
  getWeeklyLikeActivity,
  getApprovedPlaces,
} from "../../services/superAdmin.api";

import { useSuperAdmin } from "../../hooks/useSuperAdmin";
export default function SuperAdminDashboard() {
  const [dashboardData, setDashboardData] = useState({
  pending: 0,
  visitors: 0,
  favorites: 0,
  approvedPlaces: [],
  popularPlaces: [],
  weeklyActivity: [],
  loading: true,
  error: "",
});

useEffect(() => {
  let isMounted = true;

  const fetchDashboardData = async () => {
    try {
      const results = await Promise.allSettled([
        getPendingPlaces(),
        getVisitorCount(),
        getFavoriteStats(),
        getApprovedPlaces(),
        getPopularPlaces(),
        getWeeklyLikeActivity(),
      ]);

      if (!isMounted) return;

      const [
        pendingResult,
        visitorResult,
        favoriteResult,
        approvedResult,
        popularResult,
        weeklyResult,
      ] = results;

      const getData = (result) =>
        result.status === "fulfilled" ? result.value : null;

      const pendingData = getData(pendingResult);
      const visitorData = getData(visitorResult);
      const favoriteData = getData(favoriteResult);
      const approvedData = getData(approvedResult);
      const popularData = getData(popularResult);
      const weeklyData = getData(weeklyResult);

      const approvedPlaces = approvedData?.places || [];

      // Prevent duplicate destination IDs.
      const uniquePlaces = new Map();

      [...staticPlaces, ...approvedPlaces].forEach((place) => {
        if (place?.id) {
          uniquePlaces.set(place.id, place);
        }
      });

      setDashboardData({
        pending: pendingData?.count ?? 0,
        visitors: visitorData?.totalVisitors ?? 0,
        favorites: favoriteData?.stats?.totalLikes ?? 0,
        approvedPlaces: [...uniquePlaces.values()],
        popularPlaces: popularData?.popularPlaces || [],
        weeklyActivity: weeklyData?.activity || [],
        loading: false,
        error: "",
      });
    } catch (error) {
      console.error("Dashboard analytics error:", error);

      if (isMounted) {
        setDashboardData((previous) => ({
          ...previous,
          loading: false,
          error: "Unable to load dashboard analytics.",
        }));
      }
    }
  };

  fetchDashboardData();

  return () => {
    isMounted = false;
  };
}, []);
const totalDestinations = dashboardData.approvedPlaces.length;

// Destination category distribution
const categoryData = Object.values(
  dashboardData.approvedPlaces.reduce((acc, place) => {
    const category = place.category || "Other";

    if (!acc[category]) {
      acc[category] = {
        name: category,
        value: 0,
      };
    }

    acc[category].value += 1;
    return acc;
  }, {})
);

// Resolve destination names for popular places.
// Static destinations are resolved from places.js.
// Manager destinations are resolved from MongoDB details.
const popularChartData = dashboardData.popularPlaces.map((item) => {
  const staticPlace = staticPlaces.find(
    (place) => place.id === item.placeId
  );

  return {
    name:
      item.details?.name ||
      staticPlace?.name ||
      item.placeId,
    likes: item.totalLikes,
  };
});

const weeklyChartData = dashboardData.weeklyActivity.map((item) => ({
  date: new Date(`${item._id}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  }),
  likes: item.totalLikes,
}));

const chartColors = [
  "#F59E0B",
  "#10B981",
  "#3B82F6",
  "#EC4899",
  "#8B5CF6",
  "#14B8A6",
  "#F97316",
  "#64748B",
];
  const navigate = useNavigate();
  const { superAdmin, handleSuperAdminLogout } = useSuperAdmin();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Use the photo URL returned by your Super Admin profile API.
  const profilePhoto =
    superAdmin?.profileImage ||
    superAdmin?.photo ||
    superAdmin?.avatar ||
    "/Chandan.jpg";

  const adminName =
  superAdmin?.fullname ||
  superAdmin?.name ||
  "Chandan Kumar Gouda";
  const adminEmail = superAdmin?.email || "Administrator";
  const initials = adminName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await handleSuperAdminLogout();
      navigate("/super-admin/login", { replace: true });
    } catch (error) {
      console.error("Super Admin logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const navigation = [
    {
      label: "OVERVIEW",
      items: [
        {
          name: "Dashboard",
          path: "/super-admin/dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      label: "MANAGEMENT",
      items: [
        {
          name: "Manage Destinations",
          path: "/super-admin/places",
          icon: MapPin,
        },
        {
          name: "Pending Approvals",
          path: "/super-admin/pending-destinations",
          icon: Clock,
        },
        {
          name: "Visitors",
          path: "/super-admin/visitors",
          icon: Users,
        },
        {
          name: "Popular Places",
          path: "/super-admin/popular",
          icon: Heart,
        },
      ],
    },
  ];

 const stats = [
  {
    title: "Total Destinations",
    value: dashboardData.loading ? "..." : totalDestinations,
    description: "Static and approved destinations",
    icon: MapPin,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Pending Approvals",
    value: dashboardData.loading ? "..." : dashboardData.pending,
    description: "Awaiting your review",
    icon: Clock,
    color: "bg-orange-50 text-orange-600",
    path: "/super-admin/pending-destinations",
  },
  {
    title: "Total Favourites",
    value: dashboardData.loading ? "..." : dashboardData.favorites,
    description: "Saved destination records",
    icon: Heart,
    color: "bg-pink-50 text-pink-600",
  },
];

  const shortcuts = [
    {
      title: "Review Destinations",
      description: "Approve or reject manager submissions.",
      icon: CheckCircle2,
      path: "/super-admin/pending-destinations",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Manage Visitors",
      description: "View registered visitor accounts.",
      icon: Users,
      path: "/super-admin/visitors",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Popular Destinations",
      description: "Explore the most favourited places.",
      icon: TrendingUp,
      path: "/super-admin/popular",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffaf3] text-slate-800">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-orange-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-xl p-2 text-slate-700 hover:bg-orange-50"
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="flex items-center gap-2">
  <Link to="/" className="flex items-center gap-2">
    <img
      src="/OdishaYatra.png"
      alt="Odisha Yatra"
      className="h-9 w-9 rounded-full object-cover"
    />

    <span className="font-extrabold text-slate-800">
      Odisha <span className="text-orange-500">Yatra</span>
    </span>
  </Link>
</div>

        <ShieldCheck className="text-orange-500" size={23} />
      </header>

      <div className="flex min-h-screen">

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-orange-100 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
<div className="flex h-[82px] items-center justify-between border-b border-orange-100 px-5">
  <Link
    to="/"
    className="flex items-center gap-3 cursor-pointer"
  >
    <img
      src="/OdishaYatra.png"
      alt="Odisha Yatra"
      className="h-12 w-12 rounded-full object-cover"
    />

    <div>
      <h2 className="text-lg font-extrabold text-slate-800">
        Odisha <span className="text-orange-500">Yatra</span>
      </h2>

      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
        Admin Console
      </p>
    </div>
  </Link>

  <button
    onClick={() => setSidebarOpen(false)}
    className="rounded-lg p-2 text-slate-500 hover:bg-orange-50 lg:hidden"
    aria-label="Close navigation"
  >
    <X size={20} />
  </button>
</div>

          {/* Navigation */}
          <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
            {navigation.map((group) => (
              <div key={group.label}>
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.17em] text-slate-400">
                  {group.label}
                </p>

                <div className="space-y-1.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        end={item.path === "/super-admin/dashboard"}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                            isActive
                              ? "bg-orange-50 text-orange-600 shadow-sm"
                              : "text-slate-600 hover:bg-orange-50/70 hover:text-orange-600"
                          }`
                        }
                      >
                        <Icon size={19} />
                        <span className="flex-1">{item.name}</span>

                        {item.name === "Pending Approvals" && (
                          <span className="rounded-full bg-orange-100 px-2 py-1 text-[10px] font-bold text-orange-700">
                            Review
                          </span>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Sidebar Profile */}
          <div className="border-t border-orange-100 p-4">
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-[#fff8ed] p-3">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt={adminName}
                  className="h-11 w-11 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                  {initials}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                  {adminName}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {adminEmail}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
            >
              <LogOut size={19} />
              {loggingOut ? "Signing out..." : "Logout"}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">

          {/* Desktop Navbar */}
          <header className="hidden h-[82px] items-center justify-between border-b border-orange-100 bg-white px-6 xl:px-10 lg:flex">
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                Administration Overview
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Manage and monitor your Odisha Yatra platform.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/super-admin/pending-destinations")}
                className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
              >
                <Bell size={17} />
                Pending Approvals
              </button>

              <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-orange-100">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt={adminName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-orange-100 font-bold text-orange-700">
                    {initials}
                  </div>
                )}
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">

            {/* Welcome Hero */}
            <section className="relative overflow-hidden rounded-[28px] border border-orange-100 bg-gradient-to-br from-[#fff0d9] via-[#fff8ec] to-[#e9f5e9] p-6 shadow-sm sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/40" />
              <div className="pointer-events-none absolute -bottom-28 right-44 h-64 w-64 rounded-full bg-orange-200/20 blur-2xl" />

              <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-orange-700">
                    <ShieldCheck size={15} />
                    SUPER ADMIN PANEL
                  </span>

                  <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-800 sm:text-4xl lg:text-[42px]">
                    Welcome back,{" "}
                    <span className="text-orange-600">
                      {adminName.split(" ")[0]}
                    </span>
                    !
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                    Your control centre for managing destinations,
                    reviewing submissions and helping travellers
                    discover the beauty of Odisha.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() =>
                        navigate("/super-admin/pending-destinations")
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
                    >
                      <Clock size={18} />
                      Review Pending Submissions
                      <ArrowUpRight size={17} />
                    </button>

                    <button
                      onClick={() =>
                        navigate("/super-admin/places")
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/80 px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
                    >
                      <MapPin size={18} />
                      Manage Destinations
                    </button>
                  </div>
                </div>

                {/* Admin Profile on Right */}
                <div className="mx-auto w-full max-w-[250px] rounded-[26px] border border-white bg-white/80 p-5 text-center shadow-lg shadow-orange-100/60 backdrop-blur-sm">
                  <div className="relative mx-auto mb-4 h-28 w-28">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt={adminName}
                        className="h-full w-full rounded-full border-4 border-white object-cover shadow-md"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-orange-400 to-orange-600 text-3xl font-extrabold text-white shadow-md">
                        {initials}
                      </div>
                    )}

                    <span className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white">
                      <CheckCircle2 size={15} />
                    </span>
                  </div>

                  <h3 className="truncate text-lg font-extrabold text-slate-800">
                    {adminName}
                  </h3>

                  <p className="mt-1 break-all text-xs text-slate-500">
                    {adminEmail}
                  </p>

                  <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    <ShieldCheck size={14} />
                    Super Administrator
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Odisha Yatra Management
                  </p>
                </div>
              </div>
            </section>

            {/* Overview */}
            <section>
              <div className="mb-5">
                <h2 className="text-xl font-extrabold text-slate-800">
                  Platform Overview
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  A snapshot of your tourism platform.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <button
                      key={stat.title}
                      onClick={() =>
                        stat.path && navigate(stat.path)
                      }
                      disabled={!stat.path}
                      className="group rounded-2xl border border-orange-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md disabled:cursor-default"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`rounded-xl p-3 ${stat.color}`}>
                          <Icon size={22} />
                        </div>
                        <ArrowUpRight
                          size={18}
                          className="text-slate-300 transition group-hover:text-orange-500"
                        />
                      </div>

                      <p className="mt-5 text-3xl font-extrabold text-slate-800">
                        {stat.value}
                      </p>

                      <h3 className="mt-1 text-sm font-bold text-slate-700">
                        {stat.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        {stat.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Dashboard Analytics */}
<section className="space-y-5">
  <div>
    <h2 className="text-xl font-extrabold text-slate-800">
      Platform Analytics
    </h2>
    <p className="mt-1 text-sm text-slate-500">
      Explore destination distribution and visitor engagement.
    </p>
  </div>

  {dashboardData.error && (
    <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
      {dashboardData.error}
    </p>
  )}

  <div className="grid gap-5 xl:grid-cols-2">

    {/* Destination Category Donut */}
    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <h3 className="font-extrabold text-slate-800">
        Destinations by Category
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Distribution of all listed destinations
      </p>

      <div className="mt-5 h-[300px]">
        {dashboardData.loading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading category data...
          </div>
        ) : categoryData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No destination data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={3}
                cornerRadius={5}
                isAnimationActive={true}
                animationDuration={1100}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={chartColors[index % chartColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>

    {/* Popular Destinations */}
    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <h3 className="font-extrabold text-slate-800">
        Most Favourited Destinations
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Top destinations based on total favourites
      </p>

      <div className="mt-5 h-[300px]">
        {dashboardData.loading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading popular destinations...
          </div>
        ) : popularChartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No favourite activity yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={popularChartData}
              layout="vertical"
              margin={{ top: 5, right: 15, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis
                type="category"
                dataKey="name"
                width={115}
                tick={{ fontSize: 10 }}
              />
              <Tooltip />
              <Bar
                dataKey="likes"
                name="Favourites"
                fill="#F59E0B"
                radius={[0, 7, 7, 0]}
                isAnimationActive={true}
                animationDuration={1200}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>

    {/* Weekly Activity */}
    <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm xl:col-span-2">
      <h3 className="font-extrabold text-slate-800">
        Weekly Favourite Activity
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Daily favourite additions over the last seven days
      </p>

      <div className="mt-5 h-[280px]">
        {dashboardData.loading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading weekly activity...
          </div>
        ) : weeklyChartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No weekly activity available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={weeklyChartData}
              margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="likes"
                name="Favourites"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
                isAnimationActive={true}
                animationDuration={1300}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>

  </div>
</section>

            {/* Quick Management */}
            <section>
              <div className="mb-5">
                <h2 className="text-xl font-extrabold text-slate-800">
                  Quick Management
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Access your most important administrative tasks.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {shortcuts.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      onClick={() => navigate(item.path)}
                      className="group flex items-center gap-4 rounded-2xl border border-orange-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
                    >
                      <div className={`rounded-xl p-3 ${item.color}`}>
                        <Icon size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-slate-800">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>

                      <ChevronRight
                        size={19}
                        className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-orange-500"
                      />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* About Odisha Yatra */}
            <section className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                    <Compass size={23} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800">
                      Explore Incredible Odisha
                    </h3>
                    <p className="text-xs text-slate-400">
                      Odisha Yatra Tourism Platform
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Help visitors discover temples, beaches, waterfalls,
                  heritage sites, parks and hidden destinations
                  across Odisha.
                </p>

                <button
                  onClick={() => navigate("/")}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700"
                >
                  Visit Website
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-emerald-600 shadow-sm">
                    <Leaf size={23} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800">
                      Responsible Destination Management
                    </h3>
                    <p className="text-xs text-slate-500">
                      Quality and trusted information
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Carefully review destination information and images
                  submitted by managers to maintain reliable,
                  useful information for travellers.
                </p>
              </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-orange-100 pt-5 text-center text-xs text-slate-400">
              © 2026 Odisha Yatra · Super Admin Console
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
