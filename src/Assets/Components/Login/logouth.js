import React from "react";
import { useNavigate } from "react-router-dom";

export default function Logouth() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Lógica de cierre de sesión
    localStorage.removeItem("token"); // o cualquier dato de sesión
    navigate("/login"); // Redirige al login
  };

  return (
    <button onClick={handleLogout} className="text-white">
      Cerrar Sesión
    </button>
  );
}