import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);

export const setupMSW = () => {
  server.listen({
    onUnhandledRequest: 'warn',
  });
  
  if (typeof process !== 'undefined') {
    process.on('exit', () => {
      server.close();
    });
  }
};

export { server };
