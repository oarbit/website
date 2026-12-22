// enums
import type { BrandEnum } from '@/platform/enums';

interface Props {
  /** The company (the blueprint), the product, or the model. */
  brand?: BrandEnum;
  /** The minimum is 32px for a horizontal logo, 24px for a mark. */
  height?: number;
  /** Forces the reversed version, for a navy band in either theme. */
  onNavy?: boolean;
  /** Ignored by the blueprint, which has one form. */
  variant?: 'horizontal' | 'mark';
}

export default Props;
