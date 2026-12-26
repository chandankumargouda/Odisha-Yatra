
import { Link } from "react-router-dom";
import {
  Compass,
  MapPin,
  Heart,
  ShieldCheck,
  Users,
  Building2,
  TrendingUp,
  CalendarDays,
  BookOpen,
  ArrowRight,
  Search,
  Camera,
  Route,
  Star,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  const features = [
    {
      icon: Search,
      title: "Discover Tourist Places",
      description:
        "Visitors can explore temples, beaches, waterfalls, hills, historical places and picnic spots across Odisha.",
    },
    {
      icon: Heart,
      title: "Save Favourite Places",
      description:
        "Visitors can save their favourite destinations and easily find them whenever they want.",
    },
    {
      icon: Building2,
      title: "Destination Management",
      description:
        "Destination Admins can add new tourist places and provide useful information, descriptions and photographs.",
    },
    {
      icon: TrendingUp,
      title: "Weekly Popular Destinations",
      description:
        "The Super Admin can review weekly favourite and visitor activity data to identify popular destinations.",
    },
    {
      icon: BookOpen,
      title: "Tourist Guide Planning",
      description:
        "Popular destination data can help the Super Admin prepare organized tourist guides and suggested travel plans.",
    },
    {
      icon: ShieldCheck,
      title: "Centralized Management",
      description:
        "The Super Admin oversees destination information, manages platform activities and maintains the overall tourism platform.",
    },
  ];

  const roles = [
    {
      number: "01",
      icon: Users,
      title: "Visitor",
      subtitle: "Explore and discover",
      description:
        "Visitors can browse destinations, search for places, view destination details and save their favourite locations.",
      points: [
        "Explore tourist destinations",
        "Search by place and category",
        "Save and manage favourite places",
        "Discover popular destinations",
      ],
      color: "bg-blue-50 text-blue-600",
    },
    {
      number: "02",
      icon: Building2,
      title: "Destination Admin",
      subtitle: "Add and manage places",
      description:
        "Destination Admins help expand the platform by contributing information about tourist destinations.",
      points: [
        "Add new tourist destinations",
        "Upload destination photographs",
        "Provide descriptions and location details",
        "Maintain destination information",
      ],
      color: "bg-orange-50 text-orange-600",
    },
    {
      number: "03",
      icon: ShieldCheck,
      title: "Super Admin",
      subtitle: "Manage and organize tourism",
      description:
        "The Super Admin manages the overall platform, monitors destination activity and uses weekly popularity reports to plan tourist guides.",
      points: [
        "Manage visitors and destination admins",
        "Oversee destination information",
        "Review weekly popular destinations",
        "Prepare tourist guides and travel plans",
      ],
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const steps = [
    {
      icon: Building2,
      title: "Destinations Are Added",
      description:
        "Destination Admins contribute new places and their information to Odisha Yatra.",
    },
    {
      icon: Users,
      title: "Visitors Explore",
      description:
        "Visitors browse destinations, view details and save places they like.",
    },
    {
      icon: TrendingUp,
      title: "Popularity Is Analyzed",
      description:
        "The Super Admin reviews weekly favourites and visitor interaction data.",
    },
    {
      icon: Route,
      title: "Tourist Guides Are Planned",
      description:
        "Popular destinations are used as useful inputs for organizing tourist guides and travel routes.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gray-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/50" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 px-4 py-2 text-sm font-medium text-orange-300">
              <Compass size={17} />
              About Odisha Yatra
            </span>

            <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Discover Odisha.
              <span className="block text-orange-400">
                Explore More. Travel Better.
              </span>
            </h1>

            <p className="mt-6 text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Odisha Yatra is a tourism discovery platform designed
              to bring Odisha's beautiful destinations together in
              one place and make travel discovery easier for everyone.
            </p>

            <Link
              to="/explore"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-3.5 font-semibold text-white hover:bg-orange-600 transition"
            >
              Explore Destinations
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-orange-600 uppercase tracking-wider text-sm font-bold">
              Project Overview
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              One Platform to Discover the Beauty of Odisha
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Odisha has many beautiful tourist destinations,
              including ancient temples, historical monuments,
              beaches, waterfalls, forests, hills and picnic spots.
              However, discovering information about these places
              can require visitors to search across different sources.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Odisha Yatra aims to bring these destinations together
              through an organized platform where visitors can
              discover places, explore their details and save
              locations they wish to visit.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              The platform also allows Destination Admins to
              contribute tourist destinations, while the Super Admin
              oversees the platform and studies visitor interests
              to support better tourism planning.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85"
              alt="Odisha temple architecture"
              className="w-full h-[420px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white rounded-2xl shadow-xl p-5 max-w-[250px]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    Explore Odisha
                  </p>
                  <p className="text-sm text-gray-500">
                    Discover new destinations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Created It */}
      <section className="py-20 px-6 bg-orange-50/60">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-orange-600 uppercase tracking-wider text-sm font-bold">
            Our Motivation
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Why We Created Odisha Yatra
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-relaxed">
            We created this project to make information about Odisha's
            tourist destinations easier to discover and to encourage
            people to explore more places across the state.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: MapPin,
                title: "Discover Hidden Places",
                text: "Help visitors find not only famous tourist attractions but also lesser-known destinations.",
              },
              {
                icon: Heart,
                title: "Understand Visitor Interests",
                text: "Allow visitors to save destinations they like and help identify places attracting attention.",
              },
              {
                icon: Route,
                title: "Improve Travel Planning",
                text: "Use destination information and popularity trends to support organized tourist guides.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-7 border border-orange-100"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <span className="text-orange-600 uppercase tracking-wider text-sm font-bold">
              What We Offer
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Main Features of Odisha Yatra
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              A platform designed to connect visitors, destination
              contributors and tourism management.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-200 p-7 hover:shadow-lg hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <span className="text-orange-600 uppercase tracking-wider text-sm font-bold">
              Platform Management
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Three Roles, One Platform
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Each role has a different responsibility in making
              Odisha Yatra useful for travellers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.number}
                  className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center ${role.color}`}
                    >
                      <Icon size={28} />
                    </div>

                    <span className="text-4xl font-bold text-gray-100">
                      {role.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-gray-900">
                    {role.title}
                  </h3>

                  <p className="mt-1 text-orange-600 font-medium text-sm">
                    {role.subtitle}
                  </p>

                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {role.description}
                  </p>

                  <div className="mt-6 space-y-3">
                    {role.points.map((point) => (
                      <div
                        key={point}
                        className="flex gap-2 text-sm text-gray-600"
                      >
                        <Star
                          size={16}
                          className="mt-0.5 shrink-0 text-orange-500"
                        />
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <span className="text-orange-600 uppercase tracking-wider text-sm font-bold">
              Our Working Process
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              From Discovery to Tourist Guide
            </h2>

            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              See how destination contributions and visitor
              interests can help organize tourism information.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.title} className="relative">
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 h-full">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                        <Icon size={24} />
                      </div>

                      <span className="text-3xl font-bold text-gray-100">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-gray-900">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl bg-gray-950 text-white p-8 sm:p-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-orange-500/15 text-orange-400 flex items-center justify-center">
                <CalendarDays size={34} />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold">
                  Weekly Popular Destinations
                </h3>

                <p className="mt-3 text-gray-300 leading-relaxed">
                  At the end of each week, the Super Admin can
                  review the most-favourited destinations and
                  visitor activity. This information can be used
                  to identify popular places and create useful
                  tourist guides with destination suggestions
                  and travel routes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto rounded-3xl bg-orange-500 text-white text-center px-7 py-14 sm:py-16">
          <Compass size={42} className="mx-auto" />

          <h2 className="mt-5 text-3xl sm:text-4xl font-bold">
            Start Exploring Odisha Today
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-orange-50">
            Discover amazing destinations, save your favourite
            places and plan your next memorable journey.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-orange-600 hover:bg-orange-50 transition"
          >
            Explore Places
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
