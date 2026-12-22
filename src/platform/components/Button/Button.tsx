import { type FC } from 'react';
import { Link } from 'react-router';

// styles
import styles from './Button.module.css';

// types
import type { Props } from './types';

/**
 * A call to action, rendered as whatever it actually is: a route link, an
 * outside link, or a button. Orange is never a button colour, and a view
 * carries one primary button.
 */
const Button: FC<Props> = ({
  children,
  disabled = false,
  external = false,
  onClick,
  size = 'regular',
  to,
  type = 'button',
  variant = 'primary',
}) => {
  const className = [styles.root, styles[variant], size === 'small' && styles.small, disabled && styles.disabled]
    .filter(Boolean)
    .join(' ');

  if (to && external) {
    return (
      <a className={className} href={to} rel="noreferrer" target="_blank">
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
};

Button.displayName = 'Button';

export default Button;
