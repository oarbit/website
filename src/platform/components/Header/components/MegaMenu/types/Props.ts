// types
import type { MenuSection } from '@/platform/types';

interface Props {
  /** The id the trigger points at with aria-controls. */
  id: string;
  onNavigate: () => void;
  section: MenuSection;
}

export default Props;
