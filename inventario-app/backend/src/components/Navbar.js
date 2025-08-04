import { useNavigate } from 'react-router-dom';

export default function Navbar({ usuario, onLogout }) {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    onLogout();
    navigate('/');
  };

  return (
    <header className="bg-blue-600 text-white p-4 shadow flex justify-between items-center">
      <h1 className="text-lg font-bold">Inventario UTM</h1>
      <nav className="space-x-4">
        <button onClick={() => navigate('/productos')} className="hover:underline">
          Productos
        </button>
        <button onClick={() => navigate('/movimientos')} className="hover:underline">
          Movimientos
        </button>
        {usuario?.rol === 'admin' && (
          <button onClick={() => navigate('/usuarios')} className="hover:underline">
            Usuarios
          </button>
        )}
        <button onClick={cerrarSesion} className="bg-red-600 px-3 py-1 rounded hover:bg-red-700">
          Cerrar sesión
        </button>
      </nav>
    </header>
  );
}
