import { type FC, useEffect, useRef, useState } from 'react';
import { LuMonitor, LuMoon, LuSun } from 'react-icons/lu';

// enums
import { ColorSchemeEnum } from '@/platform/enums';

// styles
import styles from './ColorSchemeMenu.module.css';

// types
import type { IconType } from 'react-icons';
import type { Props } from './types';

const ICONS: Record<ColorSchemeEnum, IconType> = {
  [ColorSchemeEnum.Dark]: LuMoon,
  [ColorSchemeEnum.Light]: LuSun,
  [ColorSchemeEnum.System]: LuMonitor,
};

const OPTIONS = [ColorSchemeEnum.System, ColorSchemeEnum.Light, ColorSchemeEnum.Dark];

/**
 * The colour scheme, as the three things a reader can actually mean: follow the
 * system, or override it one way or the other. Inline, it is a row of choices
 * for the foot of the drawer; otherwise an icon that opens a short menu.
 */
const ColorSchemeMenu: FC<Props> = ({ colorScheme, inline = false, onSelect }) => {
  const [isOpen, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const Current = ICONS[colorScheme];

  /*
   * A menu that stays open after the reader has looked away is a menu in the
   * way, so a pointer press anywhere else closes it.
   */
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent): void => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);

    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  if (inline) {
    return (
      <div aria-label="Colour scheme" className={styles.inline} role="radiogroup">
        {OPTIONS.map((option) => {
          const Icon = ICONS[option];

          return (
            <button
              aria-checked={option === colorScheme}
              className={[styles.option, styles.inlineOption, option === colorScheme && styles.selected]
                .filter(Boolean)
                .join(' ')}
              key={option}
              onClick={() => onSelect(option)}
              role="radio"
              type="button"
            >
              <Icon aria-hidden="true" focusable="false" size={18} />
              {option}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={styles.root} onKeyDown={(event) => event.key === 'Escape' && setOpen(false)} ref={rootRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`Colour scheme: ${colorScheme.toLowerCase()}`}
        className={styles.trigger}
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <Current aria-hidden="true" focusable="false" size={18} />
      </button>

      {isOpen && (
        <div className={styles.menu} role="menu">
          {OPTIONS.map((option) => {
            const Icon = ICONS[option];

            return (
              <button
                aria-checked={option === colorScheme}
                className={[styles.option, option === colorScheme && styles.selected].filter(Boolean).join(' ')}
                key={option}
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
                role="menuitemradio"
                type="button"
              >
                <Icon aria-hidden="true" focusable="false" size={18} />
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

ColorSchemeMenu.displayName = 'ColorSchemeMenu';

export default ColorSchemeMenu;
