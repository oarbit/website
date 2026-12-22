import { type FC } from 'react';
import { LuBookText, LuCpu, LuFileText, LuNotebookPen, LuWifiOff } from 'react-icons/lu';

// enums
import { GlyphEnum } from '@/platform/enums';

// styles
import styles from './Glyph.module.css';

// types
import type { IconType } from 'react-icons';
import type { Props } from './types';

/**
 * Lucide is the one icon set: a 24px grid, 2px strokes and round line ends,
 * which is what the guidelines ask for. Naming them here rather than importing
 * them all over keeps the set to one, and keeps the pages talking about what a
 * thing is rather than which glyph to draw.
 */
const ICONS: Record<GlyphEnum, IconType> = {
  [GlyphEnum.Book]: LuBookText,
  [GlyphEnum.Chip]: LuCpu,
  [GlyphEnum.Log]: LuNotebookPen,
  [GlyphEnum.Offline]: LuWifiOff,
  [GlyphEnum.Source]: LuFileText,
};

const Glyph: FC<Props> = ({ name, size = 24 }) => {
  const Icon = ICONS[name];

  return <Icon aria-hidden="true" className={styles.root} focusable="false" size={size} />;
};

Glyph.displayName = 'Glyph';

export default Glyph;
