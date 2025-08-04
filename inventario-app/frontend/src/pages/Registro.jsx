import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    contraseña: "",
    rol: "usuario", // puedes cambiar a "admin" si lo necesitas
  });

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    try {
      await api.post("/auth/registro", form);
      setMensaje("Usuario registrado correctamente.");
      setForm({ nombre: "", email: "", contraseña: "", rol: "usuario" });

      setTimeout(() => navigate("/"), 2000); // Redirigir al login después de 2 segundos
    } catch (err) {
      setError("Error al registrar. Verifica que el correo no esté repetido.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow p-8 rounded max-w-md w-full"
      >
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Registro de Usuario
        </h2>

        {mensaje && <p className="bg-green-100 text-green-700 p-2 mb-4 rounded text-sm text-center">{mensaje}</p>}
        {error && <p className="bg-red-100 text-red-600 p-2 mb-4 rounded text-sm text-center">{error}</p>}

        <div className="mb-4">
          <label className="block text-gray-700">Nombre completo</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Juan Pérez"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Correo electrónico</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="correo@ejemplo.com"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Contraseña</label>
          <input
            type="password"
            name="contraseña"
            value={form.contraseña}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="********"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700">Rol</label>
          <select
            name="rol"
            value={form.rol}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="usuario">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
        >
          Registrar
        </button>
      </form>
    </div>
  );
}
