import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

export async function userRegister({fullname, email, password}) {
  try {
    const response = await api.post("/api/auth/user/register", {
      fullname,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log("Register failed",error);
     throw error;
  }
}

export async function userLogin({email, password}) {
  try {
    const response = await api.post("/api/auth/user/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log("Login failed",error);
     throw error;
  }
}

export async function userLogout() {
  const response = await api.get("/api/auth/user/logout");
  return response.data;
}

export async function destinationManagerLogout() {
  const response = await api.post(
    "/api/auth/destination-manager/logout"
  );
  return response.data;
}
export async function getMe() {
  try {
    const response = await api.get("/api/auth/user/getuser");
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      return null;
    }

    console.error("Get me failed:", error);
    throw error;
  }
}

// Destination Manager Registration
export async function destinationManagerRegister({
  name,
  contactName,
  phone,
  email,
  password,
  address,
}) {
  const response = await api.post(
    "/api/auth/destination-manager/register",
    {
      name,
      contactName,
      phone,
      email,
      password,
      address,
    }
  );

  return response.data;
}

// Destination Manager Login
export async function destinationManagerLogin({ email, password }) {
  const response = await api.post(
    "/api/auth/destination-manager/login",
    {
      email,
      password,
    }
  );

  return response.data;
}

// Get Destination Manager Profile
export async function getDestinationManager() {
  try {
    const response = await api.get(
      "/api/auth/destination-manager/getmanager"
    );

    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      return null;
    }

    throw error;
  }
}