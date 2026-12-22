import { type FC, type ReactNode } from 'react';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { LAYOUT_TOKENS, RADIUS_TOKENS, SHADOW_TOKENS, SPACING_TOKENS } from '@/platform/constants';

// styles
import styles from './ScaleSection.module.css';

// types
import type { ValueToken } from '@/platform/types';

const renderRows = (tokens: ValueToken[], demo?: (token: ValueToken) => ReactNode): ReactNode => (
  <ul className={styles.list}>
    {tokens.map((token) => (
      <li className={`${styles.row} ${demo ? '' : styles.rowPlain}`} key={token.name}>
        {demo && <div>{demo(token)}</div>}

        <div>
          <p className={styles.name}>
            <code>{token.name}</code> · {token.value}
          </p>
          <p className={styles.usage}>{token.usage}</p>
        </div>
      </li>
    ))}
  </ul>
);

const ScaleSection: FC = () => (
  <Section
    divider
    id="scale"
    lead="Spacing steps are multiples of four. The radii echo the hull’s rounded shoulders and the nodes, and the focus ring is amber so it reads on every background."
    size="title"
    title="Spacing, radius, shadow and layout"
  >
    <Panel title="Spacing">
      {renderRows(SPACING_TOKENS, ({ name }) => (
        <span className={styles.bar} style={{ width: `var(--${name})` }} />
      ))}
    </Panel>

    <Panel title="Radius">
      {renderRows(RADIUS_TOKENS, ({ name }) => (
        <span className={styles.radiusChip} style={{ borderRadius: `var(--${name})` }} />
      ))}
    </Panel>

    <Panel title="Shadow">
      {renderRows(SHADOW_TOKENS, ({ name }) => (
        <span className={styles.shadowChip} style={{ boxShadow: `var(--${name})` }} />
      ))}
    </Panel>

    <Panel title="Layout">{renderRows(LAYOUT_TOKENS)}</Panel>
  </Section>
);

ScaleSection.displayName = 'ScaleSection';

export default ScaleSection;
