import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { GRAPHQL_URL } from '../config/env';

// Se exporta una fábrica para que cada prueba pueda usar un cliente con caché limpia.
export const crearClienteApollo = () =>
  new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_URL }),
    cache: new InMemoryCache(),
  });

export const client = crearClienteApollo();
