import { type FC } from 'react';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './LayoutPanel.module.css';

const BREAKPOINTS = [
  { detail: 'Phone. 4 columns, 16px gutter, 24px side padding.', name: 'Under 640' },
  { detail: 'Tablet. 8 columns, menu button in the header.', name: '640 to 960' },
  { detail: 'Desktop. 12 columns, full navigation.', name: '960 to 1280' },
  { detail: 'Large. Content stops at 1200px and centres.', name: '1280 up' },
];

const LayoutPanel: FC = () => (
  <div className={styles.root}>
    <div aria-hidden="true" className={styles.columns}>
      {Array.from({ length: 12 }, (_value, index) => (
        <div className={styles.column} key={index} />
      ))}
    </div>

    <Caption>12 columns, 24px gutter, 1200px maximum content width (shown scaled).</Caption>

    <div className={styles.breakpoints}>
      {BREAKPOINTS.map(({ detail, name }) => (
        <div className={styles.breakpoint} key={name}>
          <b className={styles.name}>{name}</b>
          <span className={styles.detail}>{detail}</span>
        </div>
      ))}
    </div>
  </div>
);

LayoutPanel.displayName = 'LayoutPanel';

export default LayoutPanel;
