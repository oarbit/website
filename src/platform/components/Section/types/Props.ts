// types
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** A rule under the section, for a reference page read as one long document. */
  divider?: boolean;
  id?: string;
  lead?: ReactNode;
  /** The heading size. Reference pages use the smaller title. */
  size?: 'title' | 'web';
  title: string;
  tone?: 'navy' | 'plain' | 'raised';
}

export default Props;
