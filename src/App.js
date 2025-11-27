// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Bienvenida from "./Assets/Components/Bienvenida/bienvenida";
import Inicio from "./Assets/Components/Inicio/inicio";
import Sidebar from "./Assets/Components/Sidebar/sidebar";
import Topbar from "./Assets/Components/Topbar/topbar";
import PanelPrincipal from "./Assets/page/PanelPrincipal";
import Usuarios from "./Assets/page/Usuarios"; // ✅ llamado de Usuarios

export default function App() {
  const { isAuthenticated } = useAuth0();

  return (
    <Router>
      <Routes>
        {/* Página de bienvenida */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Bienvenida />
          }
        />

        {/* Ruta directa para Usuarios */}
        <Route
          path="/usuarios"
          element={
            <div className="flex h-screen bg-[#1e293b] text-white">
              <Sidebar />
              <div className="flex flex-col flex-1">
                <div className="sticky top-0 z-10">
                  <Topbar />
                </div>
                <main className="flex-1 overflow-y-auto p-6">
                  <Usuarios /> {/* ✅ aquí se muestra la tabla */}
                </main>
              </div>
            </div>
          }
        />

        {/* Layout completo con Sidebar y Topbar */}
        <Route
          path="/dashboard/*"
          element={
            <div className="flex h-screen bg-[#1e293b] text-white">
              <Sidebar />
              <div className="flex flex-col flex-1">
                <div className="sticky top-0 z-10">
                  <Topbar />
                </div>
                <main className="flex-1 overflow-y-auto p-6">
                  <Routes>
                    <Route path="" element={<PanelPrincipal />} />
                    <Route path="inicio" element={<Inicio />} />
                    <Route path="*" element={<PanelPrincipal />} />
                  </Routes>
                </main>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
