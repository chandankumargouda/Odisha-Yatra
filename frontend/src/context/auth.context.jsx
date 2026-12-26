import { createContext, useEffect, useState } from "react";
import {
  userLogout,
  destinationManagerLogout,
  getMe,
  getDestinationManager,
} from "../services/auth.api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [destinationManager, setDestinationManager] = useState(null);
  const [loading, setLoading] = useState(true);
useEffect(() => {
  const restoreSession = async () => {
    try {
      const [userResponse, managerResponse] = await Promise.all([
        getMe(),
        getDestinationManager(),
      ]);

      setUser(userResponse?.user || null);

      setDestinationManager(
        managerResponse?.destinationManager || null
      );
    } catch (error) {
      console.error("Session restoration failed:", error);
    } finally {
      setLoading(false);
    }
  };

  restoreSession();
}, []);
  const handleUserLogout = async () => {
    setLoading(true);
    try {
      await userLogout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleManagerLogout = async () => {
    setLoading(true);
    try {
      await destinationManagerLogout();
      setDestinationManager(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        destinationManager,
        setDestinationManager,
        loading,
        setLoading,
        handleUserLogout,
        handleManagerLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};