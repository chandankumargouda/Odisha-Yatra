import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const ProtectedManager = ({ children }) => {
  const { destinationManager, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  if (!destinationManager) {
    return <Navigate to="/login/manager" replace />;
  }

  return children;
};

export default ProtectedManager;