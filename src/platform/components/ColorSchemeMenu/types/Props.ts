// enums
import type { ColorSchemeEnum } from '@/platform/enums';

interface Props {
  colorScheme: ColorSchemeEnum;
  /** Lays the options out in a row, for the foot of the drawer. */
  inline?: boolean;
  onSelect: (colorScheme: ColorSchemeEnum) => void;
}

export default Props;
