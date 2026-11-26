import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:5000/api" // ✅ Disamakan dengan .env kamu
    : "https://edukasi-app-be.vercel.app/api"); // ✅ URL BE Vercel kamu

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  // ✅ Tambahkan ini jika BE kamu menggunakan cookie/session (opsional, tapi bagus untuk 2FA)
  // withCredentials: true 
});

export default api;