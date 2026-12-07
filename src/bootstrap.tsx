import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const App = lazy(() =>
  import('./app/App').then(module => ({
    default: module.App,
  })),
);

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Не найден элемент #root');
}

createRoot(rootElement).render(
  <Suspense fallback={'loading...'}>
    <App />
  </Suspense>,
);
