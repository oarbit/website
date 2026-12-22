// constants
import { ROUTE_PATHS } from './RoutePaths';

// enums
import { BrandEnum } from '@/platform/enums';

// types
import type { MenuSection } from '@/platform/types';

/**
 * The two dropdowns in the masthead. Each label is itself a link to an overview
 * page, so the menu is a shortcut rather than the only way in.
 */
export const MENU_SECTIONS: MenuSection[] = [
  {
    items: [
      {
        brand: BrandEnum.Oarbit,
        description: 'The on-board assistant',
        highlights: [
          'Reads your engine and equipment manuals',
          'Answers at the chart table, far from signal',
          'Names the manual and page behind every answer',
          'Keeps the maintenance log as you work',
        ],
        label: 'Oarbit',
        summary:
          'A device that lives on the boat and answers from your vessel’s own manuals, handbooks and maintenance log.',
        to: ROUTE_PATHS.oarbit,
      },
    ],
    label: 'Products',
    to: ROUTE_PATHS.products,
  },
  {
    items: [
      {
        brand: BrandEnum.Roro,
        description: 'The intelligence inside Oarbit',
        highlights: [
          'Runs on the device, not in a data centre',
          'Reads the documents that belong to your boat',
          'Says plainly when it is not sure',
          'Tuned on the vocabulary of vessels',
        ],
        label: 'Roro',
        summary: 'The language model that does the reading and the answering. The name is the Māori word for brain.',
        to: ROUTE_PATHS.roro,
      },
    ],
    label: 'Solutions',
    to: ROUTE_PATHS.solutions,
  },
];
