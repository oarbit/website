import { type FC } from 'react';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { ASSET_GROUPS } from '@/platform/constants';

// styles
import styles from './AssetsSection.module.css';

// utilities
import readAsset from '@/platform/utilities/readAsset';

const AssetsSection: FC = () => (
  <Section
    divider
    id="assets"
    lead="The mark is a hull seen from above, bow at the top, drawn as connected nodes. One orange node, always on the right at the widest point. Never rotate or mirror it, and never recolour the nodes."
    size="title"
    title="Assets"
  >
    {ASSET_GROUPS.map(({ description, files, ground, name }) => (
      <Panel key={name} note={`${description} · ${files.length} files`} title={name}>
        <ul className={styles.grid}>
          {files.map((file) => (
            <li key={file}>
              <div className={`${styles.stage} ${ground === 'dark' ? styles.dark : styles.light}`}>
                <img alt={file} className={styles.image} loading="lazy" src={readAsset(file)} />
              </div>

              <p className={styles.name}>
                <a className={styles.link} href={readAsset(file)} rel="noreferrer" target="_blank">
                  {file}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Panel>
    ))}
  </Section>
);

AssetsSection.displayName = 'AssetsSection';

export default AssetsSection;
