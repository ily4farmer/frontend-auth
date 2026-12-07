import { Outlet, type RouteObject, useRoutes } from 'react-router';
import { MainPage } from '@/pages/Main';
import { NotFoundPage } from '@/pages/NotFound';
import { RouteId, RouteUrl } from '@/shared/routes';
import { RouteErrorBoundary } from './route-error-boundary';

const authRoutes: RouteObject[] = [
  { index: true, element: <MainPage /> },
  { path: RouteUrl[RouteId.notFound], element: <NotFoundPage /> },
];

export const standaloneRoutes: RouteObject[] = [
  {
    path: RouteUrl[RouteId.main],
    Component: Outlet,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      {
        path: RouteUrl[RouteId.todo],
        lazy: async () => {
          const { TodoPage } = await import('@/pages/Todo');
          return { Component: TodoPage };
        },
      },
      {
        path: 'auth',
        children: authRoutes,
      },
      ...authRoutes,
    ],
  },
];

export default function AuthRoutes() {
  return useRoutes(authRoutes);
}
