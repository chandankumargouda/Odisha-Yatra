
import { Link } from "react-router-dom";
import { UserRound, Building2, ArrowRight } from "lucide-react";
import AuthLayout, {
  AuthHeading,
  AuthFooter,
} from "../components/AuthLayout";

export default function Chooseregistration() {
  return (
    <AuthLayout>
      <AuthHeading
        title="Join Odisha Yatra"
        subtitle="Choose how you want to be part of our journey."
      />

      <div className="space-y-4">
        <Link
          to="/register/visitor"
          className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500">
            <UserRound size={25} />
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-slate-800">
              Register as a Visitor
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Discover tourist places and plan your next trip.
            </p>
          </div>

          <ArrowRight
            size={20}
            className="text-orange-500 transition group-hover:translate-x-1"
          />
        </Link>

        <Link
          to="/register/manager"
          className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500">
            <Building2 size={25} />
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-slate-800">
              Register as a Destination Manager
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Help showcase and manage Odisha tourist destinations.
            </p>
          </div>

          <ArrowRight
            size={20}
            className="text-orange-500 transition group-hover:translate-x-1"
          />
        </Link>
      </div>

      <AuthFooter>
        Already have an account?{" "}
        <Link
          to="/login/visitor"
          className="font-semibold text-orange-600 hover:text-orange-700"
        >
          Sign in
        </Link>
      </AuthFooter>
    </AuthLayout>
  );
}
