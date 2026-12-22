// types
import type { ValueToken } from '@/platform/types';

export const SHADOW_TOKENS: ValueToken[] = [
  {
    name: 'shadow-card',
    usage: 'Cards that lift on the page. Never on the logo.',
    value: '0 1px 2px rgba(15,34,54,0.06), 0 8px 24px rgba(15,34,54,0.08)',
  },
  {
    name: 'shadow-focus',
    usage: 'Keyboard focus ring on every interactive element.',
    value: '0 0 0 3px #FFB055',
  },
];
