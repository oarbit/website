import { type FC, useState } from 'react';
import { Link } from 'react-router';
import { LuArrowRight, LuCheck } from 'react-icons/lu';

// components
import Logo from '@/platform/components/Logo';

// styles
import styles from './MegaMenu.module.css';

// types
import type { Props } from './types';

/**
 * The pane under a masthead dropdown: the items on the left, and on the right a
 * panel describing whichever one the reader is pointing at. The panel follows
 * focus as well as the pointer, so it reads the same by keyboard.
 */
const MegaMenu: FC<Props> = ({ id, onNavigate, section }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = section.items[activeIndex] ?? section.items[0];

  return (
    <div className={styles.root} id={id}>
      <div className={styles.inner}>
        <ul className={styles.items}>
          {section.items.map(({ brand, description, label, to }, index) => (
            <li key={to}>
              <Link
                aria-describedby={`${id}-detail`}
                className={[styles.item, index === activeIndex && styles.current].filter(Boolean).join(' ')}
                onClick={onNavigate}
                onFocus={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                to={to}
              >
                {/* Its own logo, not a stand-in icon. */}
                <span className={styles.itemLogo}>
                  <Logo brand={brand} height={24} variant="mark" />
                </span>

                <span className={styles.itemWords}>
                  <span className={styles.itemLabel}>{label}</span>
                  <span className={styles.itemDescription}>{description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* The detail panel is a live region: by keyboard it changes without the focus moving into it. */}
        <aside aria-live="polite" className={styles.detail} id={`${id}-detail`}>
          {active && (
            <>
              <p className={styles.detailTitle}>{active.label}</p>
              <p className={styles.detailSummary}>{active.summary}</p>

              <ul className={styles.highlights}>
                {active.highlights.map((highlight) => (
                  <li className={styles.highlight} key={highlight}>
                    <LuCheck aria-hidden="true" className={styles.tick} focusable="false" size={16} />
                    {highlight}
                  </li>
                ))}
              </ul>

              <Link className={styles.detailLink} onClick={onNavigate} to={active.to}>
                {active.label} in detail
                <LuArrowRight aria-hidden="true" focusable="false" size={16} />
              </Link>
            </>
          )}
        </aside>
      </div>

      <div className={styles.footer}>
        <Link className={styles.overview} onClick={onNavigate} to={section.to}>
          All {section.label.toLowerCase()}
          <LuArrowRight aria-hidden="true" focusable="false" size={16} />
        </Link>
      </div>
    </div>
  );
};

MegaMenu.displayName = 'MegaMenu';

export default MegaMenu;
