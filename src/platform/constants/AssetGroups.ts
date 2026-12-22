// types
import type { AssetGroup } from '@/platform/types';

/**
 * The brand artwork, which lives in public/ because the pages reference it by
 * address rather than importing it. Nothing globs public/, so a file added
 * there has to be added here too, and this list is what the brand page shows.
 */
export const ASSET_GROUPS: AssetGroup[] = [
  {
    description:
      'The drawing that stands for Oarbit Systems. Use it large: at 240px or 60mm tall and up, below which its fine lines disappear.',
    directory: 'blueprint',
    files: ['oarbit-blueprint-navy-line.svg', 'oarbit-blueprint-solid.svg', 'oarbit-blueprint-white-line.svg'],
    ground: 'light',
    name: 'Blueprint, the company mark',
  },
  {
    description: 'Full colour, flat and mono, for white or very light grounds.',
    directory: 'logos',
    files: [
      'oarbit-app-icon.svg',
      'oarbit-horizontal-flat.svg',
      'oarbit-horizontal-full-colour.svg',
      'oarbit-horizontal-mono-black.svg',
      'oarbit-horizontal-mono-navy.svg',
      'oarbit-mark-flat.svg',
      'oarbit-mark-full-colour.svg',
      'oarbit-mark-mono-navy.svg',
      'oarbit-stacked-full-colour.svg',
      'oarbit-wordmark-navy.svg',
    ],
    ground: 'light',
    name: 'Oarbit, on light backgrounds',
  },
  {
    description: 'Reversed and mono white, for navy or another dark ground.',
    directory: 'logos-on-dark',
    files: ['oarbit-horizontal-reversed.svg', 'oarbit-mark-mono-white.svg', 'oarbit-mark-reversed.svg'],
    ground: 'dark',
    name: 'Oarbit, on dark backgrounds',
  },
  {
    description: 'The same versions as Oarbit, for the model inside it.',
    directory: 'roro',
    files: [
      'roro-app-icon.svg',
      'roro-horizontal-flat.svg',
      'roro-horizontal-full-colour.svg',
      'roro-horizontal-mono-black.svg',
      'roro-horizontal-mono-navy.svg',
      'roro-mark-flat.svg',
      'roro-mark-full-colour.svg',
      'roro-mark-mono-navy.svg',
      'roro-stacked-full-colour.svg',
      'roro-wordmark-navy.svg',
    ],
    ground: 'light',
    name: 'Roro, on light backgrounds',
  },
  {
    description: 'Reversed and mono white, for navy or another dark ground.',
    directory: 'roro-on-dark',
    files: [
      'roro-horizontal-mono-white.svg',
      'roro-horizontal-reversed.svg',
      'roro-mark-mono-white.svg',
      'roro-mark-reversed.svg',
      'roro-stacked-reversed.svg',
    ],
    ground: 'dark',
    name: 'Roro, on dark backgrounds',
  },
];
