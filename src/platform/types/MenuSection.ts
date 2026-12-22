// types
import type MenuItem from './MenuItem';

interface MenuSection {
  items: MenuItem[];
  label: string;
  /** The overview page, reached by following the label itself. */
  to: string;
}

export default MenuSection;
