import { type FC } from 'react';
import { Link, NavLink } from 'react-router';
import { LuChevronDown, LuMenu, LuX } from 'react-icons/lu';

// components
import MegaMenu from './components/MegaMenu';
import ColorSchemeMenu from '@/platform/components/ColorSchemeMenu';
import Logo from '@/platform/components/Logo';

// constants
import { MENU_SECTIONS, NAV_ITEMS, ROUTE_PATHS } from '@/platform/constants';

// enums
import { BrandEnum } from '@/platform/enums';

// styles
import styles from './Header.module.css';

// types
import type { Props } from './types';

// utilities
import { toSectionId } from './utilities';

/**
 * Three sections: the company mark on the left, the menu pushed right, and the
 * colour scheme after it. Below bp-md the menu and the scheme move into the
 * drawer behind a burger button, the scheme at the foot of it.
 */
const Header: FC<Props> = ({
  colorScheme,
  menuOpen,
  menuSection,
  onCloseMenu,
  onOpenMenu,
  onSelectColorScheme,
  onSetMenuSection,
}) => (
  <header
    className={styles.root}
    onKeyDown={(event) => event.key === 'Escape' && onSetMenuSection(null)}
    onMouseLeave={() => onSetMenuSection(null)}
  >
    <div className={styles.bar}>
      <Link aria-label="Oarbit Systems, home" className={styles.brand} onClick={onCloseMenu} to={ROUTE_PATHS.home}>
        <Logo brand={BrandEnum.Blueprint} height={40} />

        {/*
         * Set in DM Sans, the brand's own display face. The wordmark file is
         * outlined so the Oarbit logo needs no font; here the font is loaded,
         * and the company name is not the product wordmark.
         */}
        <span aria-hidden="true" className={styles.wordmark}>
          Oarbit Systems
        </span>
      </Link>

      <nav aria-label="Main" className={styles.nav}>
        {/*
         * Each pane sits beside the button that opens it, so Tab moves from the
         * trigger into the pane rather than past it to the next section. The
         * pane is positioned against the masthead, not this wrapper.
         */}
        {MENU_SECTIONS.map((section) => (
          <div className={styles.section} key={section.label}>
            <button
              aria-controls={toSectionId(section.label)}
              aria-expanded={menuSection === section.label}
              aria-haspopup="true"
              className={[styles.link, styles.trigger, menuSection === section.label && styles.open]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onSetMenuSection(menuSection === section.label ? null : section.label)}
              onMouseEnter={() => onSetMenuSection(section.label)}
              type="button"
            >
              {section.label}
              <LuChevronDown aria-hidden="true" className={styles.chevron} focusable="false" size={16} />
            </button>

            {menuSection === section.label && (
              <MegaMenu id={toSectionId(section.label)} onNavigate={() => onSetMenuSection(null)} section={section} />
            )}
          </div>
        ))}

        {NAV_ITEMS.map(({ label, to }) => (
          <NavLink
            className={({ isActive }) => [styles.link, isActive && styles.current].filter(Boolean).join(' ')}
            key={to}
            onFocus={() => onSetMenuSection(null)}
            onMouseEnter={() => onSetMenuSection(null)}
            to={to}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.scheme}>
        <ColorSchemeMenu colorScheme={colorScheme} onSelect={onSelectColorScheme} />
      </div>

      <button
        aria-controls="main-menu"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close the menu' : 'Open the menu'}
        className={styles.burger}
        onClick={() => (menuOpen ? onCloseMenu() : onOpenMenu())}
        type="button"
      >
        {menuOpen ? (
          <LuX aria-hidden="true" focusable="false" size={20} />
        ) : (
          <LuMenu aria-hidden="true" focusable="false" size={20} />
        )}
      </button>
    </div>

    <div className={[styles.drawer, menuOpen && styles.drawerOpen].filter(Boolean).join(' ')} id="main-menu">
      <nav aria-label="Main">
        {MENU_SECTIONS.map(({ items, label, to }) => (
          <div className={styles.drawerGroup} key={label}>
            <Link className={styles.drawerHeading} onClick={onCloseMenu} to={to}>
              {label}
            </Link>

            {items.map((item) => (
              <NavLink className={styles.drawerLink} key={item.to} onClick={onCloseMenu} to={item.to}>
                <Logo brand={item.brand} height={22} variant="mark" />

                <span className={styles.drawerWords}>
                  {item.label}
                  <span className={styles.drawerDescription}>{item.description}</span>
                </span>
              </NavLink>
            ))}
          </div>
        ))}

        {NAV_ITEMS.map(({ label, to }) => (
          <NavLink className={styles.drawerHeading} key={to} onClick={onCloseMenu} to={to}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.drawerScheme}>
        <ColorSchemeMenu colorScheme={colorScheme} inline onSelect={onSelectColorScheme} />
      </div>
    </div>
  </header>
);

Header.displayName = 'Header';

export default Header;
