// Babel solo se usa en Jest (Vite compila la app por su cuenta).
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  // Reemplaza import.meta.env (propio de Vite) por valores compatibles con Jest
  plugins: ['babel-plugin-transform-vite-meta-env'],
};
