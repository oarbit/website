// constants
import { ROUTE_PATHS } from './RoutePaths';

// types
import type { NavColumn } from '@/platform/types';

/** The sitemap, which is the one place the brand kit is linked from. */
export const FOOTER_COLUMNS: NavColumn[] = [
  {
    items: [{ label: 'Oarbit, the on-board assistant', to: ROUTE_PATHS.oarbit }],
    name: 'Products',
  },
  {
    items: [{ label: 'Roro, the intelligence', to: ROUTE_PATHS.roro }],
    name: 'Solutions',
  },
  {
    items: [
      { label: 'Contact', to: ROUTE_PATHS.contact },
      { label: 'Brand kit', to: ROUTE_PATHS.brand },
    ],
    name: 'Company',
  },
];
