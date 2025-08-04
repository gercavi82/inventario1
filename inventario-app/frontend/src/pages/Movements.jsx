import { useEffect, useState } from "react";
import api from "../services/api";

export default function Movements() {
  const [movimientos, setMovimientos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchMovimientos = async () => {
      try {
        const res = await api.get("/movimientos");
        setMovimientos(res.data);
      } catch (error) {
        console.error("Error al cargar movimientos", error);
      } finally {
        setCargando(false);
      }
    };

    fetchMovimientos();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-center">Historial de Movimientos</h2>

      {cargando ? (
        <p className="text-center text-gray-500">Cargando movimientos...</p>
      ) : movimientos.length === 0 ? (
        <p className="text-center text-gray-500">No hay movimientos registrados.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded">
            <thead className="bg-gray-200 text-left">
              <tr>
                <th className="p-3">Fecha</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Producto</th>
                <th className="p-3">Cantidad</th>
                <th className="p-3">Usuario</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map((m) => (
                <tr key={m.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{new Date(m.fecha).toLocaleString()}</td>
                  <td
                    className={`p-3 font-bold ${
                      m.tipo === "entrada" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {m.tipo}
                  </td>
                  <td className="p-3">{m.producto}</td>
                  <td className="p-3">{m.cantidad}</td>
                  <td className="p-3">{m.usuario}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
