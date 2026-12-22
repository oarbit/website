// enums
import { ColorSchemeEnum } from '@/platform/enums';

// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

// utilities
import applyTheme from '@/platform/utilities/applyTheme';
import readColorScheme from '@/platform/utilities/readColorScheme';
import resolveTheme from '@/platform/utilities/resolveTheme';

/**
 * The colour scheme. The root element is the single place the choice is
 * expressed — the tokens and the logo swap both read it — so applying it is
 * part of setting it, and no component has to remember to.
 * @param {SliceOptions} options - the options handed to every slice.
 * @returns {StateCreator<Slice>} the theme slice.
 */
const createThemeSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  (set) => {
    const colorScheme = readColorScheme();

    return {
      // state
      colorScheme,
      theme: resolveTheme(colorScheme),

      // actions
      setColorScheme: (next) => {
        const theme = resolveTheme(next);

        logger.debug(`${createThemeSlice.name}: setting colour scheme to "${next}", drawing "${theme}"`);
        applyTheme(next, theme);

        set({ colorScheme: next, theme });
      },
      syncSystemTheme: () =>
        set((state) => {
          /*
           * Only System follows the operating system. An explicit choice is the
           * reader overriding it, and stays put when the system changes.
           */
          if (state.colorScheme !== ColorSchemeEnum.System) {
            return state;
          }

          const theme = resolveTheme(ColorSchemeEnum.System);

          logger.debug(`${createThemeSlice.name}: the system asked for "${theme}"`);
          applyTheme(ColorSchemeEnum.System, theme);

          return { ...state, theme };
        }),
    };
  };

export default createThemeSlice;
