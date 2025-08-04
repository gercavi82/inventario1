import { useEffect, useState } from "react";
import api from "../services/api";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: "", categoria: "", stock: "", precio: "" });
  const [editando, setEditando] = useState(null);

  const cargarProductos = async () => {
    const res = await api.get("/productos");
    setProductos(res.data);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editando) {
      await api.put(`/productos/${editando}`, form);
    } else {
      await api.post("/productos", form);
    }

    setForm({ nombre: "", categoria: "", stock: "", precio: "" });
    setEditando(null);
    cargarProductos();
  };

  const handleEditar = (producto) => {
    setForm(producto);
    setEditando(producto.id);
  };

  const handleEliminar = async (id) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      await api.delete(`/productos/${id}`);
      cargarProductos();
    }
  };

  return (
    <div className="p-6">
      <form
        className="grid md:grid-cols-4 gap-4 bg-white p-4 shadow rounded mb-6"
        onSubmit={handleSubmit}
      >
        <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} className="border p-2" required />
        <input type="text" name="categoria" placeholder="Categoría" value={form.categoria} onChange={handleChange} className="border p-2" required />
        <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} className="border p-2" required />
        <input type="number" name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} className="border p-2" step="0.01" required />
        <button type="submit" className="bg-green-600 text-white col-span-4 md:col-span-1 p-2 rounded hover:bg-green-700">
          {editando ? "Actualizar" : "Agregar"}
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Nombre</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-t hover:bg-gray-100">
                <td className="p-3">{p.nombre}</td>
                <td className="p-3">{p.categoria}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">${parseFloat(p.precio).toFixed(2)}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => handleEditar(p)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Editar</button>
                  <button onClick={() => handleEliminar(p.id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
