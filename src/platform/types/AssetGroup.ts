interface AssetGroup {
  description: string;
  /** The directory under public/, which is also the first part of the address. */
  directory: string;
  /** The file names in that directory, in the order the brand page shows them. */
  files: string[];
  ground: 'dark' | 'light';
  name: string;
}

export default AssetGroup;
