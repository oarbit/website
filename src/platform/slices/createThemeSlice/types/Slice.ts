// enums
import type { ColorSchemeEnum } from '@/platform/enums';

// types
import type { Theme } from '@/platform/types';

interface Slice {
  // state
  /** What the reader chose: System, Light or Dark. */
  colorScheme: ColorSchemeEnum;
  /** What that choice resolves to right now, and what the page is drawn in. */
  theme: Theme;

  // actions
  setColorScheme: (colorScheme: ColorSchemeEnum) => void;
  /** Re-reads the system preference, for when the operating system flips. */
  syncSystemTheme: () => void;
}

export default Slice;
