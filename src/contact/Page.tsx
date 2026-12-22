import { type FC } from 'react';
import { LuBuilding2, LuMail } from 'react-icons/lu';

// components
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';
import WaitingListForm from '@/platform/components/WaitingListForm';

// constants
import { COMPANY } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const DESCRIPTION = 'Join the waiting list for Oarbit, or write to Oarbit Systems Ltd directly.';

const Page: FC = () => {
  usePageMeta('Contact', DESCRIPTION);

  return (
    <>
      <Hero
        eyebrow="Contact"
        lead="Oarbit is being built with owners who look after their own boats. Tell us about yours."
        title="Get in touch"
      />

      <Section
        lead="Leave an address and the kind of boat you keep, and we will write before Oarbit launches. Nothing else, and nobody else."
        title="Join the waiting list"
        tone="raised"
      >
        <WaitingListForm />
      </Section>

      <Section lead="For anything the form does not cover, write to us directly." title="Write to us">
        <dl className={styles.details}>
          <div className={styles.detail}>
            <dt className={styles.term}>
              <LuMail aria-hidden="true" focusable="false" size={16} />
              Email
            </dt>
            <dd className={styles.value}>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>

          <div className={styles.detail}>
            <dt className={styles.term}>
              <LuBuilding2 aria-hidden="true" focusable="false" size={16} />
              Company
            </dt>
            <dd className={styles.value}>{COMPANY.name}</dd>
          </div>
        </dl>
      </Section>
    </>
  );
};

Page.displayName = 'ContactPage';

export default Page;
