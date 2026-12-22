import { type FC } from 'react';

// styles
import styles from './Section.module.css';

// types
import type { Props } from './types';

const Section: FC<Props> = ({ children, divider = false, id, lead, size = 'web', title, tone = 'plain' }) => (
  <section className={[styles.root, styles[tone], divider && styles.divider].filter(Boolean).join(' ')} id={id}>
    <div className={styles.inner}>
      <h2 className={size === 'title' ? styles.titleSmall : styles.title}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}

      <div className={styles.body}>{children}</div>
    </div>
  </section>
);

Section.displayName = 'Section';

export default Section;
