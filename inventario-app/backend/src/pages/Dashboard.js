import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard({ usuario }) {
  const [resumen, setResumen] = useState({
    productos: 0,
    movimientos: 0,
    alertas: 0
  });

  useEffect(() => {
    const obtenerResumen = async () => {
      try {
        const resProductos = await api.get("/productos");
        const resMovs = await api.get("/movimientos");

        const productos = resProductos.data.length;
        const movimientos = resMovs.data.length;
        const alertas = resProductos.data.filter(p => p.stock <= 5).length;

        setResumen({ productos, movimientos, alertas });
      } catch (err) {
        console.error("Error cargando dashboard", err);
      }
    };

    obtenerResumen();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Panel Principal</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-700">Productos registrados</h3>
          <p className="text-3xl font-bold text-blue-600">{resumen.productos}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-700">Movimientos</h3>
          <p className="text-3xl font-bold text-green-600">{resumen.movimientos}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-700">Alertas de stock bajo</h3>
          <p className="text-3xl font-bold text-red-600">{resumen.alertas}</p>
        </div>
      </div>
    </div>
  );
}
