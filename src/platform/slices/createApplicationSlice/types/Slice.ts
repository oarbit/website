// types
import type { Logger } from '@/platform/utilities/createLogger';

interface Slice {
  // state
  environment: string | null;
  logger: Logger;
}

export default Slice;
