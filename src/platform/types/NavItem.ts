interface NavItem {
  /** Set for an address outside the site, which opens in a new tab. */
  external?: boolean;
  /** A hash, for the in-page navigation on the brand page. */
  hash?: string;
  label: string;
  to: string;
}

export default NavItem;
