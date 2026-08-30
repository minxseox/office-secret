import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

export const loginApi = async (credentials) => {
  const res = await api.post("/auth/login", credentials);
  return res.data;
};

export const signupApi = async (userData) => {
  const res = await api.post("/auth/signup", userData);
  return res.data;
};
