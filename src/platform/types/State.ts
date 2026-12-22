// slices
import type { Slice as ApplicationSlice } from '@/platform/slices/createApplicationSlice';
import type { Slice as LayoutSlice } from '@/platform/slices/createLayoutSlice';
import type { Slice as ThemeSlice } from '@/platform/slices/createThemeSlice';

type State = ApplicationSlice & LayoutSlice & ThemeSlice;

export default State;
