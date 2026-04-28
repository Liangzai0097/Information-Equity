import { setupMockAdapter } from './adapter';

export const initMocks = () => {
  if (process.env.NODE_ENV === 'development' || process.env.USE_MOCK === 'true') {
    setupMockAdapter();
    console.log('[Mock] Mock adapter initialized');
  }
};

export { setupMockAdapter };
