// types
import type { ReactNode } from 'react';

interface Props {
  /** The buttons under the lead. */
  children?: ReactNode;
  /** A short mark above the title, for the part of the site this page sits in. */
  eyebrow?: string;
  lead: string;
  /** The blueprint, shown large as the guidelines ask. Off on inside pages. */
  illustration?: boolean;
  /** The page hero carries the h1, so only one page element may set this. */
  size?: 'page' | 'home';
  title: string;
}

export default Props;
