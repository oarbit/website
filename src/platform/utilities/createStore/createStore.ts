import { createStore as createZustandStore } from 'zustand/vanilla';

// slices
import createApplicationSlice from '@/platform/slices/createApplicationSlice';
import createLayoutSlice from '@/platform/slices/createLayoutSlice';
import createThemeSlice from '@/platform/slices/createThemeSlice';

// types
import type { SliceOptions, State, Store } from '@/platform/types';

/**
 * Composes each slice into the application store.
 * @param {SliceOptions} options - the options handed to every slice.
 * @returns {Store} a vanilla store, so it can be created once per app instance and shared via context.
 */
const createStore = (options: SliceOptions): Store =>
  createZustandStore<State>()((...args) => ({
    ...createApplicationSlice(options)(...args),
    ...createLayoutSlice(options)(...args),
    ...createThemeSlice(options)(...args),
  }));

export default createStore;
