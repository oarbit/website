// constants
import { ASSET_GROUPS } from '@/platform/constants';

// types
import type { Asset } from '@/platform/types';

// utilities
import readAsset from '@/platform/utilities/readAsset';

/**
 * Every file in one group of brand artwork.
 * @param {string} directory - the directory under public/, such as "logos".
 * @returns {Asset[]} the files in that group, each with its address.
 */
const readAssetGroup = (directory: string): Asset[] =>
  (ASSET_GROUPS.find((group) => group.directory === directory)?.files ?? []).map((name) => ({
    name,
    url: readAsset(directory, name),
  }));

export default readAssetGroup;
