
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  UserRound,
  Phone,
  Mail,
  Lock,
  MapPinned,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";

import AuthLayout, {
  AuthHeading,
  AuthInput,
  AuthError,
  AuthFooter,
  RoleSwitch,
} from "../components/AuthLayout";

export default function ManagerRegister() {
  const { handleDestinationManagerRegister, loading } = useAuth();

  const nameRef = useRef(null);
  const contactNameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const addressRef = useRef(null);

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const managerData = {
      name: nameRef.current.value.trim(),
      contactName: contactNameRef.current.value.trim(),
      phone: phoneRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      password: passwordRef.current.value,
      address: addressRef.current.value.trim(),
    };

    try {
      await handleDestinationManagerRegister(managerData);

      // Wait for Super Admin approval before login.
      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  if (submitted) {
    return (
      <AuthLayout>
        <div className="rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange-50 text-orange-500">
            <Building2 size={30} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            Application submitted!
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your Destination Manager application has been submitted.
            Please wait for Super Admin approval before signing in.
          </p>

          <Link
            to="/login/manager"
            className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-lg bg-orange-500 font-semibold text-white hover:bg-orange-600"
          >
            Go to Manager Login
          </Link>

          <Link
            to="/"
            className="mt-5 inline-block text-sm text-slate-500 hover:text-orange-600"
          >
            Back to Home
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <AuthHeading
        title="Manager Registration"
        subtitle="Join us in showcasing the beauty of Odisha."
      />

      <RoleSwitch active="manager" mode="register" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthError message={error} />

        <AuthInput
          ref={nameRef}
          icon={Building2}
          label="Organization / Business Name"
          name="name"
          placeholder="e.g. Puri Tourism Office"
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <AuthInput
            ref={contactNameRef}
            icon={UserRound}
            label="Contact Person"
            name="contactName"
            placeholder="Full name"
            required
          />

          <AuthInput
            ref={phoneRef}
            icon={Phone}
            label="Phone Number"
            type="tel"
            name="phone"
            placeholder="9876543210"
            required
          />
        </div>

        <AuthInput
          ref={emailRef}
          icon={Mail}
          label="Email Address"
          type="email"
          name="email"
          placeholder="business@example.com"
          required
        />

        <AuthInput
          ref={passwordRef}
          icon={Lock}
          label="Password"
          type="password"
          name="password"
          placeholder="Create a password"
          minLength={6}
          required
        />

        <AuthInput
          ref={addressRef}
          icon={MapPinned}
          label="Office / Organization Address"
          name="address"
          placeholder="District, Odisha"
          required
        />

        <p className="text-xs leading-5 text-slate-400">
          Your account may require Super Admin approval before you
          can manage destinations.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-orange-500 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Submitting application..." : "Submit Manager Application"}
        </button>
      </form>

      <AuthFooter>
        Already registered?{" "}
        <Link
          to="/login/manager"
          className="font-semibold text-orange-600"
        >
          Sign in
        </Link>
      </AuthFooter>
    </AuthLayout>
  );
}
