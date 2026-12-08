/** Configuración de Jest para pruebas unitarias con React Testing Library + MSW. */
export default {
  // Entorno jsdom con fetch, Request y Response nativos de Node (necesarios para MSW 2)
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  // Algunas dependencias de MSW se publican solo como ESM (.mjs): se transforman con Babel
  transform: { '^.+\\.(mjs|js|jsx)$': 'babel-jest' },
  transformIgnorePatterns: ['/node_modules/(?!until-async/).+\\.(js|cjs|json)$'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx', // Punto de entrada: solo arranca MSW en el navegador y monta la app
    '!src/mocks/browser.js', // Service worker del navegador (se prueba con Cypress)
    '!src/test-utils.jsx',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70, branches: 70 },
  },
};
