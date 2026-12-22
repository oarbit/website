// types
import type { ValueToken } from '@/platform/types';

export const LAYOUT_TOKENS: ValueToken[] = [
  {
    name: 'content-max',
    usage: 'Widest the page content gets.',
    value: '1200px',
  },
  {
    name: 'text-max',
    usage: 'Widest a block of reading text gets, about 70 characters.',
    value: '680px',
  },
  {
    name: 'gutter',
    usage: 'Gap between grid columns. 16px below 640px.',
    value: '24px',
  },
  {
    name: 'bp-sm',
    usage: 'Phone to tablet. One column below this.',
    value: '640px',
  },
  {
    name: 'bp-md',
    usage: 'Tablet to desktop. Navigation collapses below this.',
    value: '960px',
  },
  {
    name: 'bp-lg',
    usage: 'Large desktop.',
    value: '1280px',
  },
];
