import { type FC } from 'react';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './LogoPanel.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const VERSIONS = [
  {
    caption: 'Full colour, on white and light grounds',
    directory: 'logos',
    file: 'oarbit-horizontal-full-colour.svg',
    ground: 'light',
  },
  {
    caption: 'Reversed, on navy and dark grounds',
    directory: 'logos-on-dark',
    file: 'oarbit-horizontal-reversed.svg',
    ground: 'dark',
  },
  { caption: 'Flat, two solid colours', directory: 'logos', file: 'oarbit-horizontal-flat.svg', ground: 'light' },
  {
    caption: 'Mono, for one-colour print and engraving',
    directory: 'logos',
    file: 'oarbit-horizontal-mono-navy.svg',
    ground: 'light',
  },
] as const;

/** The mark at its four reference sizes. 24px is the minimum. */
const SIZES = [96, 64, 40, 24];

const LogoPanel: FC = () => (
  <div className={styles.root}>
    <div className={styles.row}>
      {VERSIONS.map(({ caption, directory, file, ground }) => (
        <div key={file}>
          <div className={`${styles.tile} ${ground === 'dark' ? styles.dark : styles.light}`}>
            <img alt={caption} className={styles.art} src={readAsset(directory, file)} />
          </div>

          <Caption>{caption}</Caption>
        </div>
      ))}

      <div>
        <div className={`${styles.tile} ${styles.light}`}>
          <img
            alt="Stacked"
            className={`${styles.art} ${styles.stacked}`}
            src={readAsset('logos', 'oarbit-stacked-full-colour.svg')}
          />
        </div>

        <Caption>Stacked</Caption>
      </div>
    </div>

    <div>
      <div className={styles.clearSpace}>
        <div className={styles.clearSpaceInner}>
          <img
            alt="Clear space around the mark"
            className={styles.art}
            src={readAsset('logos', 'oarbit-mark-full-colour.svg')}
          />
        </div>
      </div>

      <Caption>Clear space: one orange node on every side, a fifth of the mark’s height.</Caption>
    </div>

    <div>
      <div className={styles.sizes}>
        {SIZES.map((size) => (
          <img
            alt={`The mark at ${size} pixels`}
            key={size}
            src={readAsset('logos', 'oarbit-mark-full-colour.svg')}
            style={{ height: size }}
          />
        ))}
      </div>

      <Caption>Mark at 96, 64, 40 and 24px. 24px is the minimum on screen.</Caption>
    </div>
  </div>
);

LogoPanel.displayName = 'LogoPanel';

export default LogoPanel;
