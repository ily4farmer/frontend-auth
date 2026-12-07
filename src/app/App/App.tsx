import '@fontsource-variable/inter/wght.css';
import './styles/styles.css';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from '@/shared/ui';
import { AppProviders } from '../providers/providers';
import { AppRoutes } from '../routes/routes';

export const App = () => {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </ErrorBoundary>
  );
};
