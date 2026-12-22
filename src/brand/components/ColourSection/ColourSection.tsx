import { type FC, type ReactNode } from 'react';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { COLOR_TOKENS } from '@/platform/constants';

// styles
import styles from './ColourSection.module.css';

// types
import type { ColorToken } from '@/platform/types';

const renderSwatches = (tokens: ColorToken[]): ReactNode => (
  <ul className={styles.grid}>
    {tokens.map(({ name, usage, value }) => (
      <li className={styles.swatch} key={name}>
        <div className={styles.chip} style={{ background: `var(--${name})` }} />

        <div className={styles.meta}>
          <p className={styles.name}>
            <code>{name}</code>
          </p>
          <p className={styles.value}>
            {value.light}
            {value.dark ? ` · dark ${value.dark}` : ''}
          </p>
          <p className={styles.usage}>{usage}</p>
        </div>
      </li>
    ))}
  </ul>
);

const ColourSection: FC = () => (
  <Section
    divider
    id="colour"
    lead="Navy and ocean carry the brand. Orange is the signal colour: one thing per view, and it takes navy text, never white. Put navy text on orange and amber, and use accent-text for small orange text."
    size="title"
    title="Colour"
  >
    <Panel note="The same value in both themes." title="Brand">
      {renderSwatches(COLOR_TOKENS.filter(({ value }) => !value.dark))}
    </Panel>

    <Panel note="One value per theme. Use the switch in the masthead to see them move." title="Interface">
      {renderSwatches(COLOR_TOKENS.filter(({ value }) => value.dark))}
    </Panel>
  </Section>
);

ColourSection.displayName = 'ColourSection';

export default ColourSection;
