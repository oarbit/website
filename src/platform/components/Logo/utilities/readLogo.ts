// enums
import { BrandEnum } from '@/platform/enums';

// utilities
import readAsset from '@/platform/utilities/readAsset';

/**
 * Picks the file for the brand and the ground it sits on. The names carry the
 * ground, so the choice is a name rather than a directory.
 * @param {BrandEnum} brand - whose mark to draw.
 * @param {string} variant - horizontal or mark; the blueprint ignores it.
 * @param {boolean} reversed - the version for a dark ground.
 * @returns {string} the address of the file.
 */
const readLogo = (brand: BrandEnum, variant: string, reversed: boolean): string => {
  // The company mark is the line drawing, navy on light grounds and white on dark.
  if (brand === BrandEnum.Blueprint) {
    return readAsset(reversed ? 'oarbit-blueprint-white-line.svg' : 'oarbit-blueprint-navy-line.svg');
  }

  const name = brand.toLowerCase();

  return readAsset(reversed ? `${name}-${variant}-reversed.svg` : `${name}-${variant}-full-colour.svg`);
};

export default readLogo;
