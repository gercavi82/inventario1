import { RouteObject } from "react-router-dom";
import Login from "../pages/Login";
import Registro from "../pages/Registro";
import Dashboard from "../pages/Dashboard";
import Productos from "../pages/Productos";
import Movements from "../pages/Movements";
import Usuarios from "../pages/Usuarios";
import NotFound from "../pages/NotFound";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/registro",
    element: <Registro />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/productos",
    element: <Productos />,
  },
  {
    path: "/movimientos",
    element: <Movements />,
  },
  {
    path: "/usuarios",
    element: <Usuarios />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
