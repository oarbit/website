import { type FC } from 'react';
import { Link } from 'react-router';
import { LuArrowRight } from 'react-icons/lu';

// components
import Glyph from '@/platform/components/Glyph';
import Logo from '@/platform/components/Logo';

// styles
import styles from './Card.module.css';

// types
import type { Props } from './types';

const Card: FC<Props> = ({ children, eyebrow, icon, linkLabel, linkTo, logo, title }) => (
  <div className={styles.root}>
    {/* A product or model wears its own mark; anything else takes an icon. */}
    {logo && (
      <div className={styles.logo}>
        <Logo brand={logo} height={28} variant="mark" />
      </div>
    )}

    {!logo && icon && (
      <div className={styles.icon}>
        <Glyph name={icon} />
      </div>
    )}

    {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}

    <h3 className={styles.title}>{title}</h3>
    <div className={styles.text}>{children}</div>

    {linkTo && linkLabel && (
      <Link className={styles.link} to={linkTo}>
        {linkLabel}
        <LuArrowRight aria-hidden="true" focusable="false" size={16} />
      </Link>
    )}
  </div>
);

Card.displayName = 'Card';

export default Card;
