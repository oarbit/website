import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// enums
import { ColorSchemeEnum } from '@/platform/enums';
import { LogLevelEnum } from '@/platform/utilities/createLogger';

// types
import type { Store } from '@/platform/types';

// utilities
import createLogger from '@/platform/utilities/createLogger';
import createStore from '@/platform/utilities/createStore';

const STORAGE_KEY = 'oarbit-color-scheme';

/** jsdom has no real preference, so the system's answer is stubbed per test. */
const setSystemPrefersDark = (matches: boolean): void => {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query) => ({ matches, media: query }) as unknown as MediaQueryList
  );
};

const createTestStore = (): Store => createStore({ logger: createLogger(LogLevelEnum.Silent) });

describe('createThemeSlice()', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    setSystemPrefersDark(false);
  });

  afterEach(() => vi.restoreAllMocks());

  it('should follow the system when nothing has been chosen', () => {
    setSystemPrefersDark(true);

    const { colorScheme, theme } = createTestStore().getState();

    expect(colorScheme).toBe(ColorSchemeEnum.System);
    expect(theme).toBe('dark');
  });

  it('should start from the stored choice', () => {
    localStorage.setItem(STORAGE_KEY, ColorSchemeEnum.Dark);

    const { colorScheme, theme } = createTestStore().getState();

    expect(colorScheme).toBe(ColorSchemeEnum.Dark);
    expect(theme).toBe('dark');
  });

  it('should put the theme on the root element and remember the choice', () => {
    const store = createTestStore();

    store.getState().setColorScheme(ColorSchemeEnum.Dark);

    expect(store.getState().theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(STORAGE_KEY)).toBe(ColorSchemeEnum.Dark);
  });

  it('should forget the choice when the reader goes back to the system', () => {
    const store = createTestStore();

    store.getState().setColorScheme(ColorSchemeEnum.Dark);
    store.getState().setColorScheme(ColorSchemeEnum.System);

    expect(store.getState().colorScheme).toBe(ColorSchemeEnum.System);
    expect(store.getState().theme).toBe('light');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('should follow the system when it changes', () => {
    const store = createTestStore();

    expect(store.getState().theme).toBe('light');

    setSystemPrefersDark(true);
    store.getState().syncSystemTheme();

    expect(store.getState().theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('should leave an explicit choice alone when the system changes', () => {
    const store = createTestStore();

    store.getState().setColorScheme(ColorSchemeEnum.Light);
    setSystemPrefersDark(true);
    store.getState().syncSystemTheme();

    expect(store.getState().theme).toBe('light');
  });
});
