import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';

// enums
import { GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const DESCRIPTION =
  'Oarbit is an on-board assistant for leisure vessels: a device that answers from your own manuals and keeps the maintenance log.';

const Page: FC = () => {
  usePageMeta('Oarbit', DESCRIPTION);

  return (
    <>
      <Hero
        eyebrow="Products"
        illustration
        lead="A device that lives on board and answers from your vessel’s own manuals, equipment handbooks and maintenance log."
        title="Oarbit, the on-board assistant"
      >
        <Button to={ROUTE_PATHS.contact} variant="onNavy">
          Get early access
        </Button>
      </Hero>

      <Section
        lead="A boat arrives with a shelf of manuals, a folder of receipts and whatever the last owner remembered to write down. Oarbit reads all of it, and answers from it."
        title="What it is"
        tone="raised"
      >
        <div className={styles.features}>
          <Card icon={GlyphEnum.Book} title="Your manuals, understood">
            <p>
              Load the engine manual, the equipment handbooks and the survey. Ask in plain words and get the steps that
              apply to your boat, not a general answer about boats.
            </p>
          </Card>

          <Card icon={GlyphEnum.Offline} title="Works away from signal">
            <p>
              The model runs on the device on board. A mooring with no bars, a passage out of range, a marina with
              hostile wifi — the answers keep coming.
            </p>
          </Card>

          <Card icon={GlyphEnum.Source} title="Every answer names its source">
            <p>
              Oarbit says which manual and which page an answer came from, so you can check it before you open a
              seacock. When it is not sure, it says so.
            </p>
          </Card>

          <Card icon={GlyphEnum.Log} title="A maintenance log that writes itself">
            <p>
              Each job you do is recorded as you do it: what, when, which parts. The log is yours, and it goes with the
              boat at survey or sale.
            </p>
          </Card>

          <Card icon={GlyphEnum.Chip} linkLabel="Read about Roro" linkTo={ROUTE_PATHS.roro} title="Built on Roro">
            <p>
              The assistant is powered by Roro, the model we build ourselves. It is tuned on the vocabulary of boats
              rather than bolted on afterwards.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        lead="Oarbit is the first thing we have built, and the shape of the rest. Anything that follows will draw on the same intelligence and the same rule: say what to do first, then why, and name where it came from."
        title="More to come"
        tone="navy"
      >
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            Join the waiting list
          </Button>

          <Button to={ROUTE_PATHS.roro} variant="ghost">
            The intelligence behind it
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'OarbitPage';

export default Page;
