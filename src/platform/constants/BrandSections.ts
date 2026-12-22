// constants
import { ROUTE_PATHS } from './RoutePaths';

// types
import type { NavItem } from '@/platform/types';

/**
 * The brand kit is one page because it is read as a reference, so its sections
 * are in-page anchors rather than routes.
 */
export const BRAND_SECTIONS: NavItem[] = [
  { hash: 'assets', label: 'Assets', to: ROUTE_PATHS.brand },
  { hash: 'colour', label: 'Colour', to: ROUTE_PATHS.brand },
  { hash: 'type', label: 'Type', to: ROUTE_PATHS.brand },
  { hash: 'scale', label: 'Scale', to: ROUTE_PATHS.brand },
  { hash: 'components', label: 'Components', to: ROUTE_PATHS.brand },
  { hash: 'guidelines', label: 'Guidelines', to: ROUTE_PATHS.brand },
];
