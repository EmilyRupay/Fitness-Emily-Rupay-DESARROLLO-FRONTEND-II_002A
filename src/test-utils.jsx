import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { crearClienteApollo } from './graphql/client';
import { PlanProvider } from './context/PlanContext';
import App from './App';
import { STORAGE_KEY } from './utils/constantes';

// Renderiza la aplicación completa en una ruta, con un cliente Apollo nuevo
// (caché limpia) para que las pruebas no dependan unas de otras.
export function renderApp(ruta = '/') {
  return render(
    <ApolloProvider client={crearClienteApollo()}>
      <MemoryRouter initialEntries={[ruta]}>
        <PlanProvider>
          <App />
        </PlanProvider>
      </MemoryRouter>
    </ApolloProvider>
  );
}

// Renderiza un componente suelto con los providers que necesita.
export function renderConProviders(ui, { ruta = '/', path = '*' } = {}) {
  return render(
    <ApolloProvider client={crearClienteApollo()}>
      <MemoryRouter initialEntries={[ruta]}>
        <PlanProvider>
          <Routes>
            <Route path={path} element={ui} />
          </Routes>
        </PlanProvider>
      </MemoryRouter>
    </ApolloProvider>
  );
}

// Guarda un estado inicial del plan en localStorage antes de renderizar
export function sembrarPlan(estado) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}
