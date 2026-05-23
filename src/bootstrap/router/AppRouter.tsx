import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { publicRoutes } from "./routes";

const router = createBrowserRouter([publicRoutes]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
