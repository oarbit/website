// enums
import { BrandEnum } from '@/platform/enums';

// utilities
import readAsset from '@/platform/utilities/readAsset';

/**
 * Picks the file for the brand and the ground it sits on. Both versions are in
 * the markup and CSS shows the one the ground calls for, so the right logo is
 * painted before any script runs. The files carry no margin, so clear space is
 * added wherever this is placed.
 * @param {BrandEnum} brand - whose mark to draw.
 * @param {string} variant - horizontal or mark; the blueprint ignores it.
 * @param {boolean} reversed - the version for a dark ground.
 * @returns {string} the built URL of the file.
 */
const readLogo = (brand: BrandEnum, variant: string, reversed: boolean): string => {
  // The company mark is the line drawing, navy on light grounds and white on dark.
  if (brand === BrandEnum.Blueprint) {
    return readAsset('blueprint', reversed ? 'oarbit-blueprint-white-line.svg' : 'oarbit-blueprint-navy-line.svg');
  }

  const name = brand.toLowerCase();
  const directory = brand === BrandEnum.Roro ? 'roro' : 'logos';

  return reversed
    ? readAsset(`${directory}-on-dark`, `${name}-${variant}-reversed.svg`)
    : readAsset(directory, `${name}-${variant}-full-colour.svg`);
};

export default readLogo;
