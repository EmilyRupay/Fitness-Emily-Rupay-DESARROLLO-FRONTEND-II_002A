// Rutas base del backend. BASE_URL vale "/" en desarrollo y "/<repo>/" en GitHub Pages.
// Se usa una URL absoluta para que funcione igual en el navegador y en Jest (Node).
const BASE_URL = import.meta.env.BASE_URL;

export const API_URL = `${window.location.origin}${BASE_URL}api`;
export const GRAPHQL_URL = `${window.location.origin}${BASE_URL}graphql`;
