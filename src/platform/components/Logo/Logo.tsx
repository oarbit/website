import { type FC } from 'react';

// enums
import { BrandEnum } from '@/platform/enums';

// styles
import styles from './Logo.module.css';

// types
import type { Props } from './types';

// utilities
import { readLogo } from './utilities';

const LABELS: Record<BrandEnum, string> = {
  [BrandEnum.Blueprint]: 'Oarbit Systems',
  [BrandEnum.Oarbit]: 'Oarbit',
  [BrandEnum.Roro]: 'Roro',
};

const Logo: FC<Props> = ({ brand = BrandEnum.Oarbit, height = 36, onNavy = false, variant = 'horizontal' }) => {
  const label = LABELS[brand];

  if (onNavy) {
    return <img alt={label} src={readLogo(brand, variant, true)} style={{ height }} />;
  }

  return (
    <>
      <img alt={label} className={styles.onLight} src={readLogo(brand, variant, false)} style={{ height }} />
      <img alt={label} className={styles.onDark} src={readLogo(brand, variant, true)} style={{ height }} />
    </>
  );
};

Logo.displayName = 'Logo';

export default Logo;
