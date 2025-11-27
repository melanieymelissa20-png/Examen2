// ./Assets/Components/Bienvenida/Bienvenida.jsx
import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

function Bienvenida() {
  const { loginWithRedirect } = useAuth0();

  return (
    <div
      className="flex flex-col items-center justify-center h-screen text-white p-6"
      style={{
        backgroundImage: "url('https://cdn.pixabay.com/photo/2025/11/05/14/23/14-23-07-783_1280.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-[#1e293b]/70 p-10 rounded-lg text-center max-w-xl">
        <h1 className="text-5xl font-extrabold mb-6 tracking-wide drop-shadow-lg">
          Bienvenida a <span className="text-cyan-300">EQUILIBRIO</span>
        </h1>
        <p className="text-lg mb-8 leading-relaxed drop-shadow-md">
          Este espacio está diseñado para ayudarte a gestionar tus proyectos, equipos y tareas con armonía. Inicia sesión para acceder a tu panel de control.
        </p>
        <button
          onClick={() => loginWithRedirect()}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-6 rounded shadow-lg transition duration-300"
        >
          Iniciar Sesión
        </button>
      </div>
    </div>
  );
}

export default Bienvenida;
