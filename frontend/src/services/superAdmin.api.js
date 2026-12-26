import axios from "axios";

const API = axios.create({
  baseURL:"http://localhost:5000",
  withCredentials: true,
});

export const superAdminLogin = async (credentials) => {
  const response = await API.post("/api/super-admin/login", credentials);
  return response.data;
};

export const getSuperAdminProfile = async () => {
  const response = await API.get("/api/super-admin/profile");
  return response.data;
};

export const superAdminLogout = async () => {
  const response = await API.post("/api/super-admin/logout");
  return response.data;
};

// Get pending destinations
export const getPendingPlaces = async () => {
  const response = await API.get("/api/super-admin/pending-places");
  return response.data;
};

// Approve destination
export const approvePlace = async (id) => {
  const response = await API.patch(
    `/api/super-admin/approve-place/${id}`
  );
  return response.data;
};

// Reject destination
export const rejectPlace = async (id, rejectionReason) => {
  const response = await API.patch(
    `/api/super-admin/reject-place/${id}`,
    { rejectionReason }
  );
  return response.data;
};
// Dashboard analytics

export const getVisitorCount = async () => {
  const response = await API.get("/api/super-admin/visitor-count");
  return response.data;
};

export const getFavoriteStats = async () => {
  const response = await API.get("/api/super-admin/favorite-stats");
  return response.data;
};

export const getPopularPlaces = async () => {
  const response = await API.get("/api/super-admin/popular-places");
  return response.data;
};

export const getWeeklyLikeActivity = async () => {
  const response = await API.get("/api/super-admin/weekly-like-activity");
  return response.data;
};

// Fetch approved manager destinations
export const getApprovedPlaces = async () => {
  const response = await API.get("/api/destinations/explore");
  return response.data;
};