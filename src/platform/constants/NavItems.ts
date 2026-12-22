// constants
import { ROUTE_PATHS } from './RoutePaths';

// types
import type { NavItem } from '@/platform/types';

/**
 * The masthead links that are not dropdowns. Products and Solutions come from
 * MENU_SECTIONS, and the brand kit is deliberately absent: it is a reference
 * for the people who make the material, reached from the footer.
 */
export const NAV_ITEMS: NavItem[] = [{ label: 'Contact', to: ROUTE_PATHS.contact }];
