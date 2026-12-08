import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jest from 'eslint-plugin-jest';
import pluginCypress from 'eslint-plugin-cypress';

export default [
  { ignores: ['dist', 'coverage', 'public/mockServiceWorker.js', 'cypress/screenshots', 'cypress/videos'] },

  // Código de la aplicación (React + JSX)
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    plugins: { react, 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Reglas del proyecto (estándares del equipo)
      'react/prop-types': 'off', // El proyecto no usa PropTypes
      'no-console': 'warn', // Evita dejar console.log olvidados
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      eqeqeq: ['error', 'always'], // Siempre === y !==
      'prefer-const': 'error',
      'no-var': 'error',
      curly: ['error', 'multi-line'],
      'react/jsx-key': 'error', // Toda lista debe tener key
      'react/self-closing-comp': 'warn',
      'react-hooks/set-state-in-effect': 'off', // useFetch reinicia su estado de carga al cambiar dependencias
    },
  },

  // Archivos de configuración que corren en Node
  {
    files: ['*.config.{js,cjs}', 'babel.config.cjs', 'jest.setup.js'],
    languageOptions: { globals: { ...globals.node, ...globals.jest } },
  },

  // Pruebas unitarias (Jest + Testing Library)
  {
    files: ['src/**/*.test.{js,jsx}', 'src/test-utils.jsx'],
    ...jest.configs['flat/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.jest } },
    rules: {
      ...jest.configs['flat/recommended'].rules,
      'react-refresh/only-export-components': 'off',
    },
  },

  // Pruebas E2E (Cypress)
  {
    files: ['cypress/**/*.js'],
    ...pluginCypress.configs.recommended,
    rules: {
      ...pluginCypress.configs.recommended.rules,
      'cypress/no-unnecessary-waiting': 'error',
    },
  },
];
