// src/Assets/Pages/Usuarios.jsx
import React, { useState } from "react";
import Button from "../Components/Button/button";

export default function Usuarios() {
  const [usuarios] = useState([
    { id: 1, nombre: "Carlos López", correo: "carlos@example.com", rol: "Administrador" },
    { id: 2, nombre: "Ana Pérez", correo: "ana@example.com", rol: "Editor" },
    { id: 3, nombre: "Luis García", correo: "luis@example.com", rol: "Usuario" },
    { id: 4, nombre: "Anabel Martínez", correo: "anabel.martinez@example.com", rol: "Administrador" },
    { id: 5, nombre: "Camilo Ortiz", correo: "carlos.ortiz@example.com", rol: "Usuario" },
    { id: 6, nombre: "Marta Peralta", correo: "marta.peralta@example.com", rol: "Usuario" },
    { id: 7, nombre: "Javier Torres", correo: "javier.torres@example.com", rol: "Editor" },
    { id: 8, nombre: "Sofía Ramírez", correo: "sofia.ramirez@example.com", rol: "Usuario" },
    { id: 9, nombre: "Diego Hernández", correo: "diego.hernandez@example.com", rol: "Usuario" },
    { id: 10, nombre: "Valeria Sánchez", correo: "valeria.sanchez@example.com", rol: "Administrador" },
    { id: 11, nombre: "Ricardo Díaz", correo: "ricardo.diaz@example.com", rol: "Usuario" },
    { id: 12, nombre: "Claudia Castro", correo: "claudia.castro@example.com", rol: "editor" },
    { id: 13, nombre: "Melanie Molina", correo: "melanie.molina@example.com", rol: "usuario" },
    { id: 14, nombre: "Ivan Ortega", correo: "ivan.ortega@example.com", rol: "administrador" },
    { id: 15, nombre: "Lucia Jiménez", correo: "lucia.jimenez@example.com", rol: "editor" },

  ]);

  const columnas = ["#", "Nombre", "Correo", "Rol"];

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-4">Usuarios</h1>
      <p className="mb-6 text-gray-300">
        Aquí puedes visualizar la lista de usuarios registrados en el sistema.
      </p>
      <div className="grid gap-4">
        <Button/>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border border-gray-700 rounded-lg">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              {columnas.map((col, i) => (
                <th
                  key={i}
                  className="py-3 px-4 border-b border-gray-600 font-semibold"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {usuarios.map(({ id, nombre, correo, rol }) => (
              <tr key={id} className="hover:bg-gray-700 transition-colors duration-200">
                <td className="py-3 px-4 border-b border-gray-700">{id}</td>
                <td className="py-3 px-4 border-b border-gray-700">{nombre}</td>
                <td className="py-3 px-4 border-b border-gray-700">{correo}</td>
                <td className="py-3 px-4 border-b border-gray-700">{rol}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
