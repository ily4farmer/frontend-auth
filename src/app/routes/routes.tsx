import { createBrowserRouter, RouterProvider } from 'react-router';
import { standaloneRoutes } from './all-routes';

const router = createBrowserRouter(standaloneRoutes);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
