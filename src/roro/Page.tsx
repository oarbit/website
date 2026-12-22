import { type FC } from 'react';
import { Link } from 'react-router';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Logo from '@/platform/components/Logo';
import Section from '@/platform/components/Section';

// enums
import { BrandEnum, GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const DESCRIPTION =
  'Roro is the language model inside Oarbit. It runs on the device on board, reads the boat’s own documents and names the source of every answer.';

const Page: FC = () => {
  usePageMeta('Roro', DESCRIPTION);

  return (
    <>
      <Hero
        eyebrow="Solutions"
        lead="Roro is the language model that powers Oarbit. The name is the Māori word for brain."
        title="Roro, the model inside Oarbit"
      />

      <Section
        lead="Roro is not a product you can buy. It is the part of Oarbit that does the reading and the answering, and it is built for one job rather than all of them."
        title="What Roro is"
        tone="raised"
      >
        <div className={styles.points}>
          <Card icon={GlyphEnum.Offline} title="It runs on board">
            <p>
              Roro runs on the device itself, not in a data centre you need a signal to reach. That is the whole reason
              Oarbit still answers at anchor.
            </p>
          </Card>

          <Card icon={GlyphEnum.Book} title="It reads your documents">
            <p>
              Roro answers from the manuals, handbooks and logs that belong to your boat. Your documents stay yours;
              they are not a general model’s training data.
            </p>
          </Card>

          <Card icon={GlyphEnum.Source} title="It shows its working">
            <p>
              An answer carries the manual and page it came from, so it can be checked. When the documents do not cover
              a question, Roro says so rather than filling the gap.
            </p>
          </Card>

          <Card icon={GlyphEnum.Chip} title="It speaks the boat’s language">
            <p>
              Seacock, stuffing box, shore power, anode. Roro is tuned on the vocabulary of vessels and their equipment,
              and explains the rare words rather than assuming them.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        lead="Oarbit is the product and Roro is the technology inside it. On anything a boat owner sees, Oarbit leads."
        title="Where you will see the name"
      >
        <div className={styles.naming}>
          <div className={styles.prose}>
            <p>
              Roro appears where the model itself is the subject: technical documents, model cards, release notes and
              developer material. It is never a second product alongside Oarbit, and the two marks are never joined into
              one lockup.
            </p>

            <p>
              The rules for using both marks together, and everything else about how Oarbit is drawn and written, are in
              the <Link to={ROUTE_PATHS.brand}>brand kit</Link>.
            </p>
          </div>

          {/* Roro appears at no more than three-quarters of Oarbit's height, with clear space between them. */}
          <div className={styles.marks}>
            <Logo height={44} />
            <Logo brand={BrandEnum.Roro} height={32} />
          </div>
        </div>
      </Section>

      <Section
        lead="Roro reaches people through Oarbit. If that is the thing you want, the waiting list is the way in."
        title="Get early access"
        tone="navy"
      >
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            Join the waiting list
          </Button>

          <Button to={ROUTE_PATHS.solutions} variant="ghost">
            See the assistant
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'RoroPage';

export default Page;
