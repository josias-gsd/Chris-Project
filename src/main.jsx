import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import LoginPage from "./pages/Login.jsx";
import RegisterPage from "./pages/Registrar.jsx";
import EntrouPage from "./pages/Entrou.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/registrar" element={<RegisterPage />} />
        <Route path="/entrou" element={<EntrouPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
