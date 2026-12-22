import { type FC } from 'react';

// styles
import styles from './Panel.module.css';

// types
import type { Props } from './types';

const Panel: FC<Props> = ({ children, note, title }) => (
  <div>
    <h3 className={styles.title}>{title}</h3>
    {note && <p className={styles.note}>{note}</p>}

    {children}
  </div>
);

Panel.displayName = 'Panel';

export default Panel;
