# 🏋️ FitTrack · Seguimiento de entrenamientos

Actividad sumativa **Semana 8 – "Desarrollando componentes frontend con calidad en el código"** (Forma B)
Desarrollo Frontend II (PFY2202) · Duoc UC

Aplicación React donde los usuarios **exploran entrenamientos**, ven el **detalle de cada uno**
(ejercicios, repeticiones y calorías), arman su **plan semanal** y **registran las sesiones**
completadas para seguir su progreso.

🔗 **Repositorio:** `https://github.com/TU-USUARIO/fitness-emily-rupay-pfy2202`

---

## Tecnologías

| Uso | Herramienta |
|---|---|
| Interfaz | React 19, HTML, CSS (responsive) |
| Navegación | React Router DOM 7 (`HashRouter`) |
| API REST mock | Mock Service Worker (MSW 2) · `http.get` |
| API GraphQL mock | MSW 2 · `graphql.query` / `graphql.mutation` |
| Cliente GraphQL | Apollo Client 3 (`useQuery`, `useMutation`) |
| Pruebas unitarias | **Jest 30 + React Testing Library + MSW (`setupServer`)** |
| Pruebas E2E | **Cypress 15** |
| Linting | **ESLint 9** (reglas de React, Hooks, Jest y Cypress) |
| Build | Vite 7 |

## Cómo ejecutar

```bash
npm install            # Instala dependencias (incluye el binario de Cypress)

npm run dev            # App en http://localhost:3000
npm run lint           # ESLint
npm test               # Pruebas unitarias (Jest + RTL)
npm run test:coverage  # Pruebas unitarias + reporte de cobertura (coverage/index.html)
npm run e2e            # Levanta la app y ejecuta las pruebas E2E con Cypress (modo headless)
npm run e2e:open       # Igual, pero abre la interfaz de Cypress
npm run build          # Build de producción en dist/
```

## Backend mock

**REST** – lista de entrenamientos (título, duración, categoría, nivel):

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/entrenamientos` | Lista todos los entrenamientos |
| GET | `/api/entrenamientos?categoria=Fuerza` | Filtra por categoría (Cardio, Fuerza, Flexibilidad, HIIT) |
| GET | `/api/entrenamientos/:id` | Un entrenamiento (404 si no existe) |

**GraphQL** – detalle de cada entrenamiento y registro de sesiones (`POST /graphql`):

```graphql
query GetDetalleEntrenamiento($id: ID!) {
  detalleEntrenamiento(entrenamientoId: $id) {
    id caloriasQuemadas totalEjercicios equipamiento
    ejercicios { id nombre series repeticiones descansoSegundos calorias musculo }
  }
}

mutation RegistrarSesion($entrenamientoId: ID!, $duracion: Int!) {
  registrarSesion(entrenamientoId: $entrenamientoId, duracion: $duracion) {
    id entrenamientoId fecha duracion caloriasQuemadas
  }
}
```

Los mismos `handlers` (`src/mocks/handlers.js`) se usan en dos lugares:

- **Navegador** (`src/mocks/browser.js`, `setupWorker`): desarrollo, GitHub Pages y Cypress.
- **Node** (`src/mocks/server.js`, `setupServer`): pruebas unitarias con Jest.

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Inicio: presentación, cómo funciona y resumen de progreso |
| `/entrenamientos` | Listado (REST) con búsqueda, filtro por categoría (`?categoria=`) y nivel |
| `/entrenamientos/:id` | Detalle (REST) + ejercicios (GraphQL) + agregar al plan + registrar sesión |
| `/mi-plan` | Plan semanal por día, marcar completado, historial y progreso |
| `*` | Página no encontrada |

---

## ✅ Pruebas unitarias (Jest + React Testing Library + MSW)

**Configuración**

- `jest.config.js`: entorno `jest-fixed-jsdom` (jsdom con `fetch`/`Request`/`Response` de Node, que MSW 2 necesita),
  umbral mínimo de cobertura del 70 % y exclusión de `main.jsx` y `mocks/browser.js` (solo corren en el navegador).
- `babel.config.cjs`: transforma JSX y reemplaza `import.meta.env` de Vite para que Jest lo entienda.
- `jest.setup.js`: activa `@testing-library/jest-dom` y levanta el servidor MSW antes de las pruebas
  (`onUnhandledRequest: 'error'` hace fallar cualquier llamada que no esté mockeada).
- `src/test-utils.jsx`: `renderApp(ruta)` renderiza la app con Apollo (caché limpia en cada prueba), Router y contexto.

**Suites** (56 pruebas, junto a cada archivo que prueban):

| Archivo | Qué prueba |
|---|---|
| `services/api.test.js` | Cliente REST: lista, filtro por categoría, 404 y error sin JSON |
| `mocks/handlers.test.js` | Reglas del backend GraphQL: suma de calorías, validaciones de la mutation |
| `hooks/useFetch.test.js` | Estados de carga, error, reintento y cambio de dependencias |
| `context/PlanContext.test.jsx` | Agregar/quitar del plan, cambiar día, historial, resumen, `localStorage` |
| `components/componentes.test.jsx` | Loader, ErrorMessage, EstadoVacio, EjercicioItem, ResumenProgreso, EntrenamientoCard |
| `pages/Entrenamientos.test.jsx` | Listado REST, filtros, búsqueda, estado vacío, error 500 + reintentar |
| `pages/EntrenamientoDetalle.test.jsx` | REST + GraphQL, agregar al plan, mutation, validación, errores GraphQL y 404 |
| `pages/MiPlan.test.jsx` | Estado vacío, orden por día, completar sesión, quitar, limpiar, error de mutation |
| `App.test.jsx` | Inicio, navegación, menú móvil y página 404 |

Los casos de error se simulan sobrescribiendo un handler solo para esa prueba con `server.use(...)`.

**Cobertura obtenida** (`npm run test:coverage`):

| Stmts | Branch | Funcs | Lines |
|---|---|---|---|
| **100 %** | **97.56 %** | **100 %** | **100 %** |

## 🌐 Pruebas E2E (Cypress)

`cypress.config.js` apunta a `http://localhost:3000`; la app usa el service worker de MSW, así que Cypress
prueba el sitio completo con el backend simulado. Comandos reutilizables en `cypress/support/commands.js`
(`cy.visitarApp`, `cy.abrirEntrenamiento`).

| Spec | Pruebas |
|---|---|
| `1-navegacion.cy.js` | Inicio → listado → Mi plan usando el menú · Ruta inexistente muestra 404 y vuelve al inicio |
| `2-listado.cy.js` | Cada tarjeta muestra título, duración y categoría · Filtrar por categoría, buscar y filtrar por nivel |
| `3-detalle.cy.js` | Abrir un entrenamiento y ver ejercicios, series, repeticiones y calorías · Error con id inexistente |
| `4-plan-y-registro.cy.js` | Registrar sesión con minutos personalizados (con validación) · Armar plan, cambiar día, completar, recargar y quitar |

**8 pruebas E2E** que cubren los flujos principales del usuario.

## 🧹 Linting (ESLint)

`eslint.config.js` (formato *flat config* de ESLint 9) combina las reglas recomendadas de JavaScript, React,
React Hooks, Jest y Cypress, y agrega reglas propias del proyecto: `no-console`, `eqeqeq`, `prefer-const`,
`no-var`, `curly`, `react/jsx-key` y `react/self-closing-comp`.

`.vscode/settings.json` activa `"source.fixAll.eslint": "always"` para corregir automáticamente al guardar.

## 🔁 Integración continua

`.github/workflows/calidad.yml` ejecuta en GitHub Actions, en cada push o pull request:
lint → pruebas unitarias con cobertura → build → pruebas E2E con Cypress.

## Estructura

```
├── cypress/
│   ├── e2e/                      # 4 specs, 8 pruebas E2E
│   └── support/                  # Comandos personalizados
├── public/mockServiceWorker.js   # Service worker de MSW
├── src/
│   ├── components/               # Componentes + componentes.test.jsx
│   ├── config/env.js             # URLs del backend (REST y GraphQL)
│   ├── context/PlanContext.jsx   # Plan semanal e historial (localStorage)
│   ├── graphql/                  # Cliente Apollo y queries/mutations
│   ├── hooks/                    # useFetch, useRegistrarSesion
│   ├── mocks/                    # data.js, handlers.js, browser.js, server.js
│   ├── pages/                    # Vistas + sus pruebas
│   ├── services/api.js           # Cliente REST
│   ├── utils/                    # Formato y constantes
│   ├── App.jsx · main.jsx
│   └── test-utils.jsx            # Helpers de render para las pruebas
├── eslint.config.js · jest.config.js · jest.setup.js · babel.config.cjs
└── cypress.config.js · vite.config.js
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "FitTrack: app de entrenamientos con pruebas unitarias, E2E y linting"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/fitness-emily-rupay-pfy2202.git
git push -u origin main
```
# Fitness-Emily-Rupay-DESARROLLO-FRONTEND-II_002A
