import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Lock } from "lucide-react";
import AuthLayout, {
  API,
  AuthHeading,
  AuthInput,
  AuthError,
  AuthFooter,
  RoleSwitch,
} from "../components/AuthLayout";
import { useAuth } from "../hooks/useAuth";

export default function VisiterRegister() {
  const navigate = useNavigate();

  const { handleUserRegister, loading } = useAuth();

  const [error, setError] = useState("");
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    await handleUserRegister({ fullname, email, password });

    navigate("/login/visitor");
  } catch (error) {
    setError(
      error.response?.data?.message || "Registration failed. Please try again."
    );
  }
};
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-4 py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  return (
    <AuthLayout>
      <AuthHeading
        title="Create your account"
        subtitle="Join us and discover the beauty of Odisha."
      />

      <RoleSwitch active="visitor" mode="register" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthError message={error} />

        <AuthInput
          icon={UserRound}
          label="Full Name"
          name="fullname"
          placeholder="Enter your full name"
          value={fullname}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <AuthInput
          icon={Mail}
          label="Email Address"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <AuthInput
          icon={Lock}
          label="Password"
          type="password"
          name="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center rounded-lg bg-orange-500 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Visitor Account"}
        </button>
      </form>

      <AuthFooter>
        Already have an account?{" "}
        <Link to="/login/visitor" className="font-semibold text-orange-600">
          Sign in
        </Link>
      </AuthFooter>
    </AuthLayout>
  );
}
