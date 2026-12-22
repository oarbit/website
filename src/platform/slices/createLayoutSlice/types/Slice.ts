interface Slice {
  // state
  menuOpen: boolean;
  /** The label of the open dropdown in the masthead, or null when none is. */
  menuSection: string | null;
  title: string | null;

  // actions
  closeMenu: () => void;
  openMenu: () => void;
  setMenuSection: (menuSection: string | null) => void;
  setTitle: (title: string | null) => void;
}

export default Slice;
