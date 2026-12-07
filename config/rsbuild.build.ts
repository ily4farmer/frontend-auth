import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { authFederation } from './module-federation.config';

export default defineConfig({
  source: {
    define: {
      'process.env.BACKEND_DOMAIN': JSON.stringify(process.env.BACKEND_DOMAIN),
    },
  },
  mode: 'production',
  targer: 'web',
  appName: 'frontend-auth',
  filename: {
    js: '[name].[contenthash:8].js',
    css: '[name].[contenthash:8].css',
    image: '[name].[contenthash:8][ext]',
  },
  output: {
    assetPrefix: 'auto',
    distPath: {
      root: 'dist',
    },
  },
  sourceMap: {
    js: 'source-map',
    css: true,
  },
  plugins: [pluginReact(), authFederation()],
});
