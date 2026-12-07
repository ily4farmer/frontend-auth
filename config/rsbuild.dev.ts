import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { authFederation } from './module-federation.config';

const API_PREFIX = '/api';

export default defineConfig({
  mode: 'development',
  targer: 'web',
  server: {
    host: '127.0.0.1',
    port: Number(process.env.FRONTEND_PORT || 3002),
    strictPort: true,
    open: true,
    cors: { origin: '*' },
  },
  dev: {
    assetPrefix: true,
  },
  sourceMap: {
    js: 'cheap-module-source-map',
    css: true,
  },
  proxy: {
    [API_PREFIX]: {
      target: process.env.BACKEND_DOMAIN || 'http://127.0.0.1:4000',
      pathRewrite: { [`^${API_PREFIX}(?=/|\\?|$)`]: '' },
    },
  },
  plugins: [pluginReact(), authFederation()],
});
