// constants
import { STORAGE_KEYS } from '@/platform/constants';

// enums
import { ColorSchemeEnum } from '@/platform/enums';

/**
 * The colour scheme the reader last chose. Nothing stored means they have not
 * chosen, so the system decides and goes on deciding. The inline script in
 * index.html settles the same question before the first paint, so the two must
 * agree.
 * @returns {ColorSchemeEnum} the stored scheme, or System when there is none.
 */
const readColorScheme = (): ColorSchemeEnum => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.colorScheme);

    if (stored === ColorSchemeEnum.Dark || stored === ColorSchemeEnum.Light) {
      return stored;
    }
  } catch {
    // A private window or blocked site data throws here; the system is a fine default.
  }

  return ColorSchemeEnum.System;
};

export default readColorScheme;
