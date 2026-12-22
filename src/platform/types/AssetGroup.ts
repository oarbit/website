interface AssetGroup {
  description: string;
  /** The file names in public/images/, in the order the brand page shows them. */
  files: string[];
  ground: 'dark' | 'light';
  name: string;
}

export default AssetGroup;
