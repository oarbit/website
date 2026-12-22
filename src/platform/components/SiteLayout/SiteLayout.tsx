import { type FC, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';

// components
import Footer from '@/platform/components/Footer';
import Header from '@/platform/components/Header';

// hooks
import useStore from '@/platform/hooks/useStore';

// styles
import styles from './SiteLayout.module.css';

/**
 * The shell every route renders into. It is the one component that reads the
 * store, so the header and footer below it stay lazy and take props.
 */
const SiteLayout: FC = () => {
  const { hash, pathname } = useLocation();
  const closeMenu = useStore((state) => state.closeMenu);
  const colorScheme = useStore((state) => state.colorScheme);
  const menuOpen = useStore((state) => state.menuOpen);
  const menuSection = useStore((state) => state.menuSection);
  const openMenu = useStore((state) => state.openMenu);
  const setMenuSection = useStore((state) => state.setMenuSection);
  const setColorScheme = useStore((state) => state.setColorScheme);
  const syncSystemTheme = useStore((state) => state.syncSystemTheme);

  /*
   * Following the system means following it afterwards too: the reader can
   * change it, or it can change itself at dusk, with the page already open.
   */
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');

    query.addEventListener('change', syncSystemTheme);

    return () => query.removeEventListener('change', syncSystemTheme);
  }, [syncSystemTheme]);

  /*
   * A browser restores the scroll position of the document, which on a single
   * page application means a new page opens halfway down. A link carrying a
   * hash is the exception: it is asking for a section of the page it lands on.
   */
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });

      return;
    }

    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, pathname]);

  return (
    <div className={styles.root}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <Header
        colorScheme={colorScheme}
        menuOpen={menuOpen}
        menuSection={menuSection}
        onCloseMenu={closeMenu}
        onOpenMenu={openMenu}
        onSelectColorScheme={setColorScheme}
        onSetMenuSection={setMenuSection}
      />

      <main className={styles.main} id="main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

SiteLayout.displayName = 'SiteLayout';

export default SiteLayout;
