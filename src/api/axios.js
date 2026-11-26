import axios from "axios";

// ✅ URL BE yang BENAR (sesuai deployment kamu)
const VERCEL_BE_URL = "https://edukasi-app-be.vercel.app/api";

const getApiBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL;

  // Production: pakai env var jika ada dan bukan localhost, jika tidak pakai fallback
  if (import.meta.env.PROD) {
    if (envUrl && !envUrl.includes("localhost")) {
      return envUrl;
    }
    return VERCEL_BE_URL;
  }

  // Development: pakai env var atau fallback ke localhost
  return envUrl || "http://localhost:5000/api";
};

export const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

export default api;