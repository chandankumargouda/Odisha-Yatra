
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

import AuthLayout, {
  AuthHeading,
  AuthInput,
  AuthError,
  AuthFooter,
  RoleSwitch,
} from "../components/AuthLayout";

import { useAuth } from "../hooks/useAuth";

export default function ManagerLogin() {
  const navigate = useNavigate();

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [error, setError] = useState("");

  const { handleDestinationManagerLogin, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const managerData = {
      email: emailRef.current.value.trim(),
      password: passwordRef.current.value,
    };

    try {
      await handleDestinationManagerLogin(managerData);

      navigate("/manager/dashboard");
    } catch (error) {
      console.error("Manager login failed:", error);

      setError(
        error.response?.data?.message ||
        "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <AuthLayout>
      <AuthHeading
        title="Manager Sign In"
        subtitle="Access your destination management account."
      />

      <RoleSwitch active="manager" mode="login" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthError message={error} />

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
          placeholder="Enter your password"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-orange-500 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In as Manager"}
        </button>
      </form>

      <AuthFooter>
        Not registered yet?{" "}
        <Link
          to="/register/manager"
          className="font-semibold text-orange-600"
        >
          Apply as a manager
        </Link>
      </AuthFooter>
    </AuthLayout>
  );
}
