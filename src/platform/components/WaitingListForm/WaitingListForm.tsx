import { type FC, type FormEvent, useId, useState } from 'react';
import { LuChevronDown, LuCircleAlert } from 'react-icons/lu';

// components
import Button from '@/platform/components/Button';

// constants
import { COMPANY } from '@/platform/constants';

// styles
import styles from './WaitingListForm.module.css';

// types
import type { Status } from './types';

// utilities
import { isEmailAddress } from './utilities';

const BOAT_TYPES = ['Sailing yacht', 'Motor cruiser', 'Narrowboat', 'Something else'];

const WaitingListForm: FC = () => {
  const fieldId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!isEmailAddress(email)) {
      setStatus('invalid');

      return;
    }

    /*
     * TODO: post the address to the waiting list once there is somewhere to
     * post it to. Until then the form says plainly that nothing was sent and
     * points at an address a person reads, rather than claiming a place on a
     * list that does not exist yet.
     */
    setStatus('noted');
  };

  return (
    <form className={styles.root} noValidate onSubmit={onSubmit}>
      <div>
        <label className={styles.label} htmlFor={`${fieldId}-email`}>
          Email
        </label>

        <input
          aria-describedby={status === 'invalid' ? `${fieldId}-message` : undefined}
          aria-invalid={status === 'invalid'}
          autoComplete="email"
          className={[styles.field, status === 'invalid' && styles.invalid].filter(Boolean).join(' ')}
          id={`${fieldId}-email`}
          name="email"
          onChange={(event) => {
            setEmail(event.target.value);
            setStatus('idle');
          }}
          placeholder="skipper@example.com"
          type="email"
          value={email}
        />

        {/* The error says what to do, in words beside the field, never by colour alone. */}
        {status === 'invalid' && (
          <p className={styles.message} id={`${fieldId}-message`}>
            <LuCircleAlert aria-hidden="true" className={styles.errorIcon} focusable="false" size={16} />
            Enter a full email address, like name@example.com
          </p>
        )}
      </div>

      <div>
        <label className={styles.label} htmlFor={`${fieldId}-boat`}>
          Boat type
        </label>

        {/*
         * The browser's own arrow sits hard against the edge and ignores the
         * field's padding, so the select is stripped back and given one that
         * follows the rest of the icons.
         */}
        <div className={styles.control}>
          <select className={`${styles.field} ${styles.select}`} id={`${fieldId}-boat`} name="boat">
            {BOAT_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>

          <LuChevronDown aria-hidden="true" className={styles.chevron} focusable="false" size={18} />
        </div>
      </div>

      <div className={styles.submit}>
        <Button type="submit">Join the waiting list</Button>
      </div>

      <p aria-live="polite" className={styles.confirmation} role="status">
        {status === 'noted' && (
          <>
            The waiting list is not open yet, so nothing was sent. Email{' '}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> and we will put you on it by hand.
          </>
        )}
      </p>
    </form>
  );
};

WaitingListForm.displayName = 'WaitingListForm';

export default WaitingListForm;
