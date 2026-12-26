
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

// Add or remove a favourite destination
export const toggleFavouriteAPI = async ({ placeId, placeSource }) => {
  const response = await API.post("/api/favorites/toggle", {
    placeId,
    placeSource,
  });

  return response.data;
};

// Get all favourites of the logged-in visitor
export const getMyFavouritesAPI = async () => {
  const response = await API.get("/api/favorites/my-favorites");

  return response.data;
};

// Check whether a destination is favourited
export const checkFavouriteAPI = async (placeId, placeSource) => {
  const response = await API.get(
    `/api/favorites/check/${encodeURIComponent(placeId)}`,
    {
      params: { placeSource },
    }
  );

  return response.data;
};

// Get total favourites for a destination
export const getFavouriteCountAPI = async (placeId, placeSource) => {
  const response = await API.get(
    `/api/favorites/count/${encodeURIComponent(placeId)}`,
    {
      params: { placeSource },
    }
  );

  return response.data;
};
