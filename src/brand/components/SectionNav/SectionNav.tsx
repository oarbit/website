import { type FC } from 'react';
import { Link } from 'react-router';

// constants
import { BRAND_SECTIONS } from '@/platform/constants';

// styles
import styles from './SectionNav.module.css';

/**
 * The kit is one page because it is read as a reference, so its sections are
 * anchors. The links stay under the masthead as the page scrolls.
 */
const SectionNav: FC = () => (
  <nav aria-label="Brand kit sections" className={styles.root}>
    <div className={styles.inner}>
      {BRAND_SECTIONS.map(({ hash, label, to }) => (
        <Link className={styles.link} key={hash} to={{ hash: `#${hash}`, pathname: to }}>
          {label}
        </Link>
      ))}
    </div>
  </nav>
);

SectionNav.displayName = 'SectionNav';

export default SectionNav;
