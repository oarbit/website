// constants
import {
  COLOR_TOKENS,
  FONT_FAMILIES,
  LAYOUT_TOKENS,
  RADIUS_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
  TYPE_GROUPS,
} from '@/platform/constants';

/**
 * The same tokens as a machine-readable file, for a consumer that would rather
 * generate its own output than paste CSS.
 * @returns {string} the tokens as formatted JSON.
 */
const createTokensJson = (): string =>
  JSON.stringify(
    {
      color: {
        themes: [
          { id: 'light', name: 'Light' },
          { id: 'dark', name: 'Dark' },
        ],
        tokens: COLOR_TOKENS,
      },
      layout: { tokens: LAYOUT_TOKENS },
      name: 'Oarbit',
      radius: { tokens: RADIUS_TOKENS },
      shadow: { tokens: SHADOW_TOKENS },
      spacing: { tokens: SPACING_TOKENS },
      type: { families: FONT_FAMILIES, groups: TYPE_GROUPS },
      version: 1,
    },
    null,
    2
  );

export default createTokensJson;
