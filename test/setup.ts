import { afterEach } from 'vitest';

/**
 * The theme slice writes to both, and jsdom keeps one document and one storage
 * for the whole file, so each test starts from the state a first visit sees.
 */
afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});
