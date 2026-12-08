import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Backend mock para Node (pruebas unitarias con Jest)
export const server = setupServer(...handlers);
