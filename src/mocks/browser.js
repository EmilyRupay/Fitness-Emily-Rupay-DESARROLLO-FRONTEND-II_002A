import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Backend mock para el navegador (desarrollo, GitHub Pages y Cypress)
export const worker = setupWorker(...handlers);
