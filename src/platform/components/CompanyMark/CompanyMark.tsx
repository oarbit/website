import { type FC } from 'react';

// components
import Logo from '@/platform/components/Logo';

// constants
import { COMPANY } from '@/platform/constants';

// enums
import { BrandEnum } from '@/platform/enums';

// styles
import styles from './CompanyMark.module.css';

// types
import type { Props } from './types';

/**
 * Oarbit Systems: the blueprint beside the company name. The name is set in DM
 * Sans, the brand's own display face — the outlined wordmark file is the
 * Oarbit product's, and the company is not the product.
 */
const CompanyMark: FC<Props> = ({ height = 40, onNavy = false }) => (
  <span className={[styles.root, onNavy && styles.onNavy].filter(Boolean).join(' ')}>
    <Logo brand={BrandEnum.Blueprint} height={height} onNavy={onNavy} />

    <span aria-hidden="true" className={styles.wordmark}>
      {COMPANY.shortName}
    </span>
  </span>
);

CompanyMark.displayName = 'CompanyMark';

export default CompanyMark;
