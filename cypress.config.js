import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // La app corre con `npm run dev` (Vite, puerto 3000) y MSW simula el backend en el navegador
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    defaultCommandTimeout: 8000,
  },
});
