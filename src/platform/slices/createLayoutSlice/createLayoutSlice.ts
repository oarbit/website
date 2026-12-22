// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

/**
 * The chrome around the pages: the drawer, the open masthead dropdown and the
 * page title.
 * @param {SliceOptions} options - the options handed to every slice.
 * @returns {StateCreator<Slice>} the layout slice.
 */
const createLayoutSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  (set) => {
    return {
      // state
      menuOpen: false,
      menuSection: null,
      title: null,

      // actions
      closeMenu: () => set({ menuOpen: false, menuSection: null }),
      openMenu: () => set({ menuOpen: true }),
      setMenuSection: (menuSection) => set({ menuSection }),
      setTitle: (title) => {
        logger.debug(`${createLayoutSlice.name}: setting title to "${title ?? 'null'}"`);

        set({ title });
      },
    };
  };

export default createLayoutSlice;
