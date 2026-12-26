import { Navigate } from "react-router-dom";
import { useSuperAdmin } from "../hooks/useSuperAdmin";

const ProtectedSuperAdmin = ({ children }) => {
  const { superAdmin, loading } = useSuperAdmin();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  if (!superAdmin) {
    return <Navigate to="/super-admin/login" replace />;
  }

  return children;
};

export default ProtectedSuperAdmin;