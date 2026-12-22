// types
import type { ColorToken } from '@/platform/types';

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'navy',
    usage: 'Primary brand colour. Dark end of the logo gradient, wordmark and dark screens.',
    value: {
      light: '#0F2236',
    },
  },
  {
    name: 'ocean',
    usage: 'Light end of the logo gradient. Buttons and large fields, with white text.',
    value: {
      light: '#2E6C9E',
    },
  },
  {
    name: 'amber',
    usage: 'Light end of the orange node. Takes navy text.',
    value: {
      light: '#FFB055',
    },
  },
  {
    name: 'orange',
    usage:
      'Signal colour: the orange node and one highlight per view. Takes navy text, never white. Not for small text on white (3.3:1).',
    value: {
      light: '#E8650F',
    },
  },
  {
    name: 'sky',
    usage: 'Light end of the reversed logo gradient. Use on navy.',
    value: {
      light: '#CFE8FA',
    },
  },
  {
    name: 'harbour',
    usage: 'Dark end of the reversed logo gradient. Use on navy.',
    value: {
      light: '#5FA3D6',
    },
  },
  {
    name: 'surface',
    usage: 'Page ground.',
    value: {
      light: '#FFFFFF',
      dark: '#0F2236',
    },
  },
  {
    name: 'surface-raised',
    usage: 'Cards, panels and banded sections on surface.',
    value: {
      light: '#EEF3F7',
      dark: '#17304A',
    },
  },
  {
    name: 'ink',
    usage: 'Headings and body text on surface and surface-raised.',
    value: {
      light: '#0F2236',
      dark: '#F4F8FB',
    },
  },
  {
    name: 'ink-muted',
    usage: 'Secondary text and captions on surface and surface-raised.',
    value: {
      light: '#4A6075',
      dark: '#A9BECF',
    },
  },
  {
    name: 'line',
    usage: 'Decorative dividers only. Too light to be the only edge of a control.',
    value: {
      light: '#C5D3DE',
      dark: '#2C4A66',
    },
  },
  {
    name: 'link',
    usage: 'Links and interactive text on surface and surface-raised.',
    value: {
      light: '#2E6C9E',
      dark: '#8CC4EC',
    },
  },
  {
    name: 'accent-text',
    usage: 'Orange for small text, on surface and surface-raised.',
    value: {
      light: '#B34700',
      dark: '#FFB055',
    },
  },
  {
    name: 'error',
    usage: 'Error messages and the border of a field with an error, on surface. Only for errors.',
    value: {
      light: '#B3261E',
      dark: '#FF8A80',
    },
  },
];
