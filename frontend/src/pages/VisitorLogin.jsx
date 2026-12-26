import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import AuthLayout, {
  API,
  AuthHeading,
  AuthInput,
  AuthError,
  AuthFooter,
  RoleSwitch,
} from "../components/AuthLayout";
import { useAuth } from "../hooks/useAuth";

export default function VisitorLogin() {
  const navigate = useNavigate();

  const { loading, handleUserLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    await handleUserLogin({ email, password });
    navigate("/");
  } catch (error) {
    setError(
      error.response?.data?.message || "Invalid email or password"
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
        title="Welcome back"
        subtitle="Sign in to continue exploring Odisha."
      />

      <RoleSwitch active="visitor" mode="login" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthError message={error} />

        <AuthInput
          icon={Mail}
          label="Email Address"
          type="email"
          name="email"
          placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />

        <AuthInput
          icon={Lock}
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-orange-500 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <AuthFooter>
        Don't have an account?{" "}
        <Link to="/register/visitor" className="font-semibold text-orange-600">
          Create account
        </Link>
      </AuthFooter>
    </AuthLayout>
  );
}
