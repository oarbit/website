// enums
import type { ColorSchemeEnum } from '@/platform/enums';

interface Props {
  colorScheme: ColorSchemeEnum;
  menuOpen: boolean;
  menuSection: string | null;
  onCloseMenu: () => void;
  onOpenMenu: () => void;
  onSelectColorScheme: (colorScheme: ColorSchemeEnum) => void;
  onSetMenuSection: (menuSection: string | null) => void;
}

export default Props;
