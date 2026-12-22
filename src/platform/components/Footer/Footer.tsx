import { type FC } from 'react';
import { Link } from 'react-router';

// components
import Logo from '@/platform/components/Logo';

// constants
import { COMPANY, FOOTER_COLUMNS, ROUTE_PATHS } from '@/platform/constants';

// styles
import styles from './Footer.module.css';

/** The sitemap, and the only place the brand kit is linked from. */
const Footer: FC = () => (
  <footer className={styles.root}>
    <div className={styles.inner}>
      <div className={styles.columns}>
        <div className={styles.about}>
          <Link aria-label="Oarbit, home" className={styles.brand} to={ROUTE_PATHS.home}>
            <Logo height={40} onNavy />
          </Link>

          <p className={styles.strap}>{COMPANY.strapline}</p>
        </div>

        {FOOTER_COLUMNS.map(({ items, name }) => (
          <nav aria-label={name} key={name}>
            <h2 className={styles.heading}>{name}</h2>

            {items.map(({ label, to }) => (
              <Link className={styles.link} key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className={styles.bottom}>
        <span>
          &copy; {new Date().getFullYear()} {COMPANY.name}
        </span>
      </div>
    </div>
  </footer>
);

Footer.displayName = 'Footer';

export default Footer;
