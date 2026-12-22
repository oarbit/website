// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

/**
 * What the application knows about itself: the build it is running and the
 * logger everything else writes to.
 * @param {SliceOptions} options - the options handed to every slice.
 * @returns {StateCreator<Slice>} the application slice.
 */
const createApplicationSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  () => {
    return {
      // state
      environment: import.meta.env.MODE ?? null,
      logger,
    };
  };

export default createApplicationSlice;
