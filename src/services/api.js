import axios from "axios";
const api = axios.create({
  baseURL: "https://project-chris-backend.vercel.app/",
});

export default api;
