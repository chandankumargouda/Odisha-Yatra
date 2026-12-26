
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

export const getMyDestinations = async () => {
  const response = await API.get("/api/destinations/my-places");
  return response.data;
};
