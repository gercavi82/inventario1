import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Productos from "./pages/Productos";
import Movements from "./pages/Movements";
import Usuarios from "./pages/Usuarios";

function App() {
  const [usuario, setUsuario] = useState(null);

  // Verifica el token al cargar la app
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const [, payload] = token.split(".");
        const decoded = JSON.parse(atob(payload));
        setUsuario({ id: decoded.id, rol: decoded.rol });
      } catch (err) {
        console.error("Token inválido");
        localStorage.removeItem("token");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUsuario(null);
  };

  return (
    <Router>
      {usuario && <Navbar usuario={usuario} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={!usuario ? <Login onLogin={setUsuario} /> : <Navigate to="/productos" />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas protegidas */}
        {usuario && (
          <>
            <Route path="/productos" element={<Productos />} />
            <Route path="/movimientos" element={<Movements />} />
            {usuario.rol === 'admin' && (
              <Route path="/usuarios" element={<Usuarios />} />
            )}
          </>
        )}

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
