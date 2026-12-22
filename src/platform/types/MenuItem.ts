// enums
import type { BrandEnum } from '@/platform/enums';

interface MenuItem {
  /** Whose mark stands for the item; products and models show their own logo. */
  brand: BrandEnum;
  /** The line under the label in the list of items. */
  description: string;
  /** What the detail pane says about it, three or four points. */
  highlights: string[];
  label: string;
  /** The paragraph at the top of the detail pane. */
  summary: string;
  to: string;
}

export default MenuItem;
