import { type FC } from 'react';

// components
import Caption from '@/platform/components/Caption';

// styles
import styles from './RoroPanel.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const ALONE = [
  { caption: 'Full colour', directory: 'roro', file: 'roro-horizontal-full-colour.svg' },
  { caption: 'Flat', directory: 'roro', file: 'roro-horizontal-flat.svg' },
  { caption: 'One colour', directory: 'roro', file: 'roro-horizontal-mono-navy.svg' },
] as const;

const RoroPanel: FC = () => (
  <div className={styles.root}>
    <div>
      <div className={`${styles.pair} ${styles.light}`}>
        <img alt="Oarbit" className={styles.oarbit} src={readAsset('logos', 'oarbit-horizontal-full-colour.svg')} />
        <img alt="Roro" className={styles.roro} src={readAsset('roro', 'roro-horizontal-full-colour.svg')} />
      </div>

      <Caption>
        Oarbit leads; Roro is no taller than three-quarters of it, and the two never join into one lockup.
      </Caption>
    </div>

    <div>
      <div className={`${styles.pair} ${styles.dark}`}>
        <img
          alt="Oarbit"
          className={styles.oarbit}
          src={readAsset('logos-on-dark', 'oarbit-horizontal-reversed.svg')}
        />
        <img alt="Roro" className={styles.roro} src={readAsset('roro-on-dark', 'roro-horizontal-reversed.svg')} />
      </div>

      <Caption>Reversed, on navy.</Caption>
    </div>

    <div>
      <div className={styles.row}>
        {ALONE.map(({ caption, directory, file }) => (
          <div key={file}>
            <div className={styles.tile}>
              <img alt={caption} className={styles.art} src={readAsset(directory, file)} />
            </div>

            <Caption>{caption}</Caption>
          </div>
        ))}
      </div>
    </div>

    <div>
      <div className={styles.credit}>
        <span className={styles.creditLabel}>Powered by</span>
        <img alt="Roro" className={styles.roro} src={readAsset('roro', 'roro-horizontal-full-colour.svg')} />
      </div>

      <Caption>The “Powered by” credit, set in Inter and ink-muted beside the horizontal Roro logo.</Caption>
    </div>
  </div>
);

RoroPanel.displayName = 'RoroPanel';

export default RoroPanel;
