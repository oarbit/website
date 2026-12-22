import { useContext } from 'react';
import { useStore as useZustandStore } from 'zustand';

// providers
import { context } from '@/platform/providers/StoreProvider';

// types
import type { State } from '@/platform/types';

/**
 * Reads a slice of the store. The store is held in context rather than in a
 * module, so a test or a second instance can have one of its own.
 * @param {Function} selector - picks what the caller needs out of the state.
 * @returns {Selected} the selected state, re-read whenever it changes.
 * @throws {Error} if used outside a StoreProvider.
 */
const useStore = <Selected>(selector: (state: State) => Selected): Selected => {
  const store = useContext(context);

  if (!store) {
    throw new Error('useStore() must be used within a StoreProvider');
  }

  return useZustandStore(store, selector);
};

export default useStore;
