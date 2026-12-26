
import { useContext } from "react";
import { AuthContext } from "../context/auth.context";

import {
  userLogin,
  userRegister,
  getMe,
  destinationManagerLogin,
  destinationManagerRegister,
  getDestinationManager,
} from "../services/auth.api";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  const {
    user,
    setUser,
    destinationManager,
    setDestinationManager,
    loading,
    setLoading,
    handleUserLogout,
    handleManagerLogout,
  } = context;

  // VISITOR LOGIN
  const handleUserLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await userLogin({ email, password });
      setUser(data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  // VISITOR REGISTER
  const handleUserRegister = async ({ fullname, email, password }) => {
    setLoading(true);
    try {
      return await userRegister({ fullname, email, password });
    } finally {
      setLoading(false);
    }
  };

  // VISITOR PROFILE
  const handleGetMe = async () => {
    setLoading(true);
    try {
      const data = await getMe();
      setUser(data.user);
      return data;
    } catch (error) {
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // DESTINATION MANAGER LOGIN
  const handleDestinationManagerLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await destinationManagerLogin({ email, password });
      setDestinationManager(data.destinationManager);
      return data;
    } finally {
      setLoading(false);
    }
  };

  // DESTINATION MANAGER REGISTER
  const handleDestinationManagerRegister = async (details) => {
    setLoading(true);
    try {
      return await destinationManagerRegister(details);
    } finally {
      setLoading(false);
    }
  };

  // DESTINATION MANAGER PROFILE
  const handleGetDestinationManager = async () => {
    setLoading(true);
    try {
      const data = await getDestinationManager();
      setDestinationManager(data.destinationManager);
      return data;
    } catch (error) {
      setDestinationManager(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    handleUserLogin,
    handleUserRegister,
    handleUserLogout,
    handleGetMe,

    destinationManager,
    handleDestinationManagerLogin,
    handleDestinationManagerRegister,
    handleDestinationManagerLogout: handleManagerLogout,
    handleGetDestinationManager,

    loading,
  };
}
