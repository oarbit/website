import { type FC } from 'react';

// styles
import styles from './Hero.module.css';

// types
import type { Props } from './types';

// utilities
import readAsset from '@/platform/utilities/readAsset';

/**
 * The navy band at the top of a page. The blueprint is a supporting
 * illustration, not a second logo: it is shown large and kept well clear of the
 * masthead so the two never read as one mark.
 */
const Hero: FC<Props> = ({ children, eyebrow, illustration = false, lead, size = 'page', title }) => (
  <header className={[styles.root, size === 'home' && styles.home].filter(Boolean).join(' ')}>
    <div className={styles.inner}>
      <div className={styles.words}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}

        <h1 className={size === 'home' ? styles.titleHome : styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>

        {children && <div className={styles.actions}>{children}</div>}
      </div>

      {illustration && (
        <img alt="" className={styles.illustration} src={readAsset('blueprint', 'oarbit-blueprint-white-line.svg')} />
      )}
    </div>
  </header>
);

Hero.displayName = 'Hero';

export default Hero;
