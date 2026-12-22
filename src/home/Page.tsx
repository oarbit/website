import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';

// enums
import { BrandEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const DESCRIPTION =
  'Oarbit is an on-board assistant that answers from your vessel’s own manuals and maintenance log, even far from signal.';

const Page: FC = () => {
  usePageMeta('Oarbit', DESCRIPTION);

  return (
    <>
      <Hero
        illustration
        lead="Oarbit answers from your vessel’s own manuals and maintenance log, at the chart table, even far from signal."
        size="home"
        title="Know your boat"
      >
        <Button to={ROUTE_PATHS.contact} variant="onNavy">
          Get early access
        </Button>

        <Button to={ROUTE_PATHS.solutions} variant="ghost">
          See the assistant
        </Button>
      </Hero>

      <Section
        lead="Oarbit Systems builds the assistant that goes on board and the intelligence that answers through it."
        title="What we build"
        tone="raised"
      >
        <div className={styles.pair}>
          <Card
            linkLabel="See the assistant"
            linkTo={ROUTE_PATHS.oarbit}
            logo={BrandEnum.Oarbit}
            title="Oarbit, the on-board assistant"
          >
            <p>
              A device that lives on the boat. Ask it a question in plain words and it answers from your own engine and
              equipment manuals, and from the log of what has already been done.
            </p>
          </Card>

          <Card linkLabel="Read about Roro" linkTo={ROUTE_PATHS.roro} logo={BrandEnum.Roro} title="The intelligence">
            <p>
              Every answer comes from Roro, the model we build ourselves. It runs on the device on board, which is why
              the assistant keeps working when the signal does not.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        lead="The same three steps, whether you are alongside with a laptop open or hove to with wet hands."
        title="How it works on board"
      >
        <div className={styles.steps}>
          <Card eyebrow="Step 1" title="Ask in plain words">
            <p>
              Ask the way you would ask an experienced crew member. Oarbit uses the boat’s own words — seacock, bilge,
              shore power — and explains the rare ones.
            </p>
          </Card>

          <Card eyebrow="Step 2" title="Read the answer, and where it came from">
            <p>
              Oarbit says what to do first, then why, and names the manual and page the answer came from. When it is not
              sure, it says so plainly.
            </p>
          </Card>

          <Card eyebrow="Step 3" title="Log what you fixed">
            <p>
              Every job goes into the maintenance log, ready for the next survey, the insurer, or whoever owns the boat
              after you.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        lead="Oarbit is still being built, with owners who look after their own boats. Leave an address and we will write before it launches."
        title="Get early access"
        tone="navy"
      >
        <div>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            Join the waiting list
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'HomePage';

export default Page;
