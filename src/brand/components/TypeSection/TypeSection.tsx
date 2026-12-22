import { type FC } from 'react';

// components
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// constants
import { TYPE_GROUPS } from '@/platform/constants';

// styles
import styles from './TypeSection.module.css';

const TypeSection: FC = () => (
  <Section
    divider
    id="type"
    lead="DM Sans SemiBold for headings, Inter for everything people read or tap. For part numbers, torque settings and measurements, turn on Inter’s clearer letter shapes with font-feature-settings: 'ss02', 'zero', 'tnum'."
    size="title"
    title="Type"
  >
    {TYPE_GROUPS.map(({ family, name, styles: typeStyles }) => (
      <Panel key={name} note={`Family: ${family}`} title={name}>
        <ul className={styles.list}>
          {typeStyles.map(
            ({ fontSize, fontWeight, letterSpacing, lineHeight, name: style, sample, smallFontSize, usage }) => (
              <li className={styles.row} key={style}>
                <p className={styles.sample} style={{ font: `var(--text-${style})`, letterSpacing }}>
                  {sample}
                </p>

                <p className={styles.name}>
                  <code>--text-{style}</code>
                </p>
                <p className={styles.spec}>
                  {fontSize} / {lineHeight} · {fontWeight}
                  {letterSpacing ? ` · ${letterSpacing}` : ''}
                  {smallFontSize ? ` · ${smallFontSize} below bp-sm` : ''}
                </p>
                <p className={styles.usage}>{usage}</p>
              </li>
            )
          )}
        </ul>
      </Panel>
    ))}
  </Section>
);

TypeSection.displayName = 'TypeSection';

export default TypeSection;
