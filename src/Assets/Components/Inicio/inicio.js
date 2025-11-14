import React from "react";

// Definición y exportación por defecto del componente StatsSection
export default function StatsSection() {
  return (
<section className="bg-[#F6F2E6] text-black py-32 px-5 text-center text-lg md:text-xl">
      
      {/* Título y descripción */}
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Bienvenido
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        Inicia Sesion
      </p>

    {/* Botón */}
      <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300">
        Iniciar Sesion
      </button>
      
    </section>
  );
}