import React from 'react';
 
const Card = ({ icon = '⭐', number = 42, text = 'Texto de ejemplo' }) => {
  return (
    <div className="w-[230px] h-[120px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl shadow-lg flex items-center gap-4 p-5 transform hover:scale-105 transition-transform duration-300 ease-out hover:shadow-xl border border-white/20">
      {/* Icono */}
      <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md text-white text-4xl shadow-inner">
        {icon}
      </div>
 
      {/* Contenido */}
      <div className="flex flex-col text-left text-white">
        <span className="text-3xl font-extrabold drop-shadow-md">{number}</span>
        <span className="text-sm font-medium opacity-90">{text}</span>
      </div>
    </div>
  );
};
 
export default Card;