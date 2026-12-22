import { type FC } from 'react';

// styles
import styles from './Caption.module.css';

// types
import type { Props } from './types';

const Caption: FC<Props> = ({ children, onNavy = false }) => (
  <p className={[styles.root, onNavy && styles.onNavy].filter(Boolean).join(' ')}>{children}</p>
);

Caption.displayName = 'Caption';

export default Caption;
