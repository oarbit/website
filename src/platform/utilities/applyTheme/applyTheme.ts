// constants
import { STORAGE_KEYS } from '@/platform/constants';

// enums
import { ColorSchemeEnum } from '@/platform/enums';

// types
import type { Theme } from '@/platform/types';

/**
 * Puts the theme on the root element, where the tokens and the logo swap read
 * it, and remembers the choice behind it. System is remembered by forgetting:
 * with nothing stored the next visit asks the system again.
 * @param {ColorSchemeEnum} colorScheme - what the reader chose.
 * @param {Theme} theme - the theme that choice resolves to now.
 * @returns {void}
 */
const applyTheme = (colorScheme: ColorSchemeEnum, theme: Theme): void => {
  document.documentElement.dataset.theme = theme;

  try {
    if (colorScheme === ColorSchemeEnum.System) {
      localStorage.removeItem(STORAGE_KEYS.colorScheme);

      return;
    }

    localStorage.setItem(STORAGE_KEYS.colorScheme, colorScheme);
  } catch {
    // Not being able to remember the choice is not worth failing over.
  }
};

export default applyTheme;
