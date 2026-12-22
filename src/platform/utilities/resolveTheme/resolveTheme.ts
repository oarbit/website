// enums
import { ColorSchemeEnum } from '@/platform/enums';

// types
import type { Theme } from '@/platform/types';

/**
 * Turns a chosen scheme into the theme actually drawn. System asks the
 * operating system, which can answer differently later.
 * @param {ColorSchemeEnum} colorScheme - what the reader chose.
 * @returns {Theme} the theme to draw.
 */
const resolveTheme = (colorScheme: ColorSchemeEnum): Theme => {
  if (colorScheme === ColorSchemeEnum.Dark) {
    return 'dark';
  }

  if (colorScheme === ColorSchemeEnum.Light) {
    return 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default resolveTheme;
