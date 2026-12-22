// types
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  disabled?: boolean;
  /** An address outside the site, which opens in a new tab. */
  external?: boolean;
  onClick?: () => void;
  size?: 'regular' | 'small';
  /** A route, or an address when external. Without one the button submits or calls onClick. */
  to?: string;
  type?: 'button' | 'submit';
  variant?: 'ghost' | 'onNavy' | 'primary' | 'secondary';
}

export default Props;
