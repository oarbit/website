import { type FC } from 'react';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { ASSET_GROUPS } from '@/platform/constants';

// styles
import styles from './AssetsSection.module.css';

// utilities
import readAssetGroup from '@/platform/utilities/readAssetGroup';

const AssetsSection: FC = () => (
  <Section
    divider
    id="assets"
    lead="The mark is a hull seen from above, bow at the top, drawn as connected nodes. One orange node, always on the right at the widest point. Never rotate or mirror it, and never recolour the nodes."
    size="title"
    title="Assets"
  >
    {ASSET_GROUPS.map(({ description, directory, ground, name }) => {
      const assets = readAssetGroup(directory);

      return (
        <Panel key={directory} note={`${description} · public/${directory}/ · ${assets.length} files`} title={name}>
          <ul className={styles.grid}>
            {assets.map(({ name: file, url }) => (
              <li key={file}>
                <div className={`${styles.stage} ${ground === 'dark' ? styles.dark : styles.light}`}>
                  <img alt={file} className={styles.image} loading="lazy" src={url} />
                </div>

                <p className={styles.name}>
                  <a className={styles.link} href={url} rel="noreferrer" target="_blank">
                    {file}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      );
    })}
  </Section>
);

AssetsSection.displayName = 'AssetsSection';

export default AssetsSection;
