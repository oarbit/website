// types
import type { Logger } from '@/platform/types';

interface Slice {
  // state
  environment: string | null;
  logger: Logger;
}

export default Slice;
