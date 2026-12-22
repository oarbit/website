// enums
import type { BrandEnum, GlyphEnum } from '@/platform/enums';

// types
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** A one-word mark above the title, in accent-text. Used for step numbers. */
  eyebrow?: string;
  icon?: GlyphEnum;
  linkLabel?: string;
  linkTo?: string;
  /** A product or model's own logo, which stands in place of an icon. */
  logo?: BrandEnum;
  title: string;
}

export default Props;
