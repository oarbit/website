// types
import type { TypeStyle } from '@/platform/types';

// utilities
import declareToken from './declareToken';

/**
 * Declares the size a type style takes below bp-sm, where the kit documents
 * one. Emitted inside a media block so a consumer pasting the tokens gets the
 * responsive rule as well.
 * @param {string} family - the font family token the style belongs to.
 * @param {TypeStyle} style - the style to declare.
 * @returns {string[]} the declaration, or nothing when the style has no small size.
 */
const declareSmallTypeStyle = (family: string, style: TypeStyle): string[] => {
  const { fontWeight, name, smallFontSize, smallLineHeight } = style;

  if (!smallFontSize || !smallLineHeight) {
    return [];
  }

  return [declareToken(`text-${name}`, `${fontWeight} ${smallFontSize}/${smallLineHeight} var(--font-${family})`)];
};

export default declareSmallTypeStyle;
