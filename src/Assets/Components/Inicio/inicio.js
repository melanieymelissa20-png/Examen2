import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

export default function StatsSection() {
  const { loginWithRedirect, isAuthenticated, user } = useAuth0();

  return (
    <section className="bg-[#F6F2E6] text-black py-32 px-5 text-center text-lg md:text-xl">
      {/* Título */}
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        {isAuthenticated ? `Hola, ${user.name}` : "Bienvenido"}
      </h2>

      {/* Descripción */}
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        {isAuthenticated
          ? "Gracias por iniciar sesión. Disfruta tu experiencia."
          : "Inicia sesión para continuar"}
      </p>

      {/* Botón de inicio de sesión */}
      {!isAuthenticated && (
        <button
          onClick={() => loginWithRedirect()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300"
        >
          Iniciar Sesión
        </button>
      )}
    </section>
  );
}
