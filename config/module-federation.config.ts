import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import packageJson from '../package.json' with { type: 'json' };

export function authFederation() {
  return pluginModuleFederation({
    name: 'auth',
    exposes: {
      './Routes': './src/app/routes/all-routes.tsx',
    },
    shared: {
      react: {
        singleton: true,
        requiredVersion: packageJson.dependencies.react,
        strictVersion: true,
      },
      'react-dom': {
        singleton: true,
        requiredVersion: packageJson.dependencies['react-dom'],
        strictVersion: true,
      },
      'react-router': {
        singleton: true,
        requiredVersion: packageJson.dependencies['react-router'],
        strictVersion: true,
      },
      antd: {
        singleton: true,
        requiredVersion: packageJson.dependencies.antd,
        strictVersion: true,
      },
    },
    shareStrategy: 'loaded-first',
    manifest: true,
    dts: false,
  });
}
