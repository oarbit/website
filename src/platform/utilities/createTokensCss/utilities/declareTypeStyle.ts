// types
import type { TypeStyle } from '@/platform/types';

// utilities
import declareToken from './declareToken';

/**
 * Declares a type style. A `font` shorthand cannot carry letter-spacing, so
 * tracking gets a token of its own beside it.
 * @param {string} family - the font family token the style belongs to.
 * @param {TypeStyle} style - the style to declare.
 * @returns {string[]} the font declaration, and the tracking one where there is any.
 */
const declareTypeStyle = (family: string, style: TypeStyle): string[] => {
  const { fontSize, fontWeight, letterSpacing, lineHeight, name, usage } = style;

  return [
    declareToken(`text-${name}`, `${fontWeight} ${fontSize}/${lineHeight} var(--font-${family})`, usage),
    ...(letterSpacing ? [declareToken(`tracking-${name}`, letterSpacing)] : []),
  ];
};

export default declareTypeStyle;
