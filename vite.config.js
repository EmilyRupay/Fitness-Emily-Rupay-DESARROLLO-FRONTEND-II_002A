import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Nombre del repositorio en GitHub (debe coincidir para GitHub Pages).
const REPO_NAME = 'fitness-emily-rupay-pfy2202';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // En desarrollo se sirve desde la raíz; en el build (y su preview), desde /<repo>/
  base: command === 'build' || isPreview ? `/${REPO_NAME}/` : '/',
  server: { port: 3000 },
  build: { chunkSizeWarningLimit: 700 },
}));
