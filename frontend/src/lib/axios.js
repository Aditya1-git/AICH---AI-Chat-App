import axios from "axios";

const rawApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
const baseURL = rawApiUrl
  ? rawApiUrl.endsWith("/api")
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : import.meta.env.DEV
    ? "http://localhost:5001/api"
    : "/api";

export const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
});
