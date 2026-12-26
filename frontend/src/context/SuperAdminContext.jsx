import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  superAdminLogin,
  getSuperAdminProfile,
  superAdminLogout,
} from "../services/superAdmin.api";

export const SuperAdminContext = createContext(null);

export const SuperAdminProvider = ({ children }) => {
  const [superAdmin, setSuperAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing Super Admin session on page refresh
  const fetchSuperAdmin = useCallback(async () => {
    try {
      const response = await getSuperAdminProfile();

      setSuperAdmin(
        response.superAdmin || response.admin || response.data?.superAdmin || null
      );
    } catch (error) {
      setSuperAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSuperAdmin();
  }, [fetchSuperAdmin]);

  // Login
  const handleSuperAdminLogin = async (credentials) => {
    const response = await superAdminLogin(credentials);

    // Refresh profile after successful login
    await fetchSuperAdmin();

    return response;
  };

  // Logout
  const handleSuperAdminLogout = async () => {
    try {
      await superAdminLogout();
    } finally {
      setSuperAdmin(null);
    }
  };

  return (
    <SuperAdminContext.Provider
      value={{
        superAdmin,
        loading,
        handleSuperAdminLogin,
        handleSuperAdminLogout,
        fetchSuperAdmin,
      }}
    >
      {children}
    </SuperAdminContext.Provider>
  );
};