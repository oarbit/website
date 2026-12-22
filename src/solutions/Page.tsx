import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Card from '@/platform/components/Card';
import Hero from '@/platform/components/Hero';
import Section from '@/platform/components/Section';

// constants
import { MENU_SECTIONS, ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

// styles
import styles from './Page.module.css';

const DESCRIPTION =
  'The intelligence Oarbit Systems builds: Roro, the model that reads a boat’s documents and answers from them.';

const Page: FC = () => {
  usePageMeta('Solutions', DESCRIPTION);

  const section = MENU_SECTIONS.find(({ to }) => to === ROUTE_PATHS.solutions);

  return (
    <>
      <Hero
        eyebrow="Solutions"
        lead="The parts that do the thinking. They reach a boat owner through a product, and they are built to be put to work in more than one."
        title="The intelligence underneath"
      />

      <Section
        lead="Roro is the building block everything we make is assembled from. It reads, it answers, and it says where the answer came from."
        title="What we build with"
        tone="raised"
      >
        <div className={styles.grid}>
          {section?.items.map(({ brand, description, highlights, label, summary, to }) => (
            <Card
              key={to}
              logo={brand}
              linkLabel={`${label} in detail`}
              linkTo={to}
              title={`${label} — ${description}`}
            >
              <p>{summary}</p>

              <ul className={styles.highlights}>
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </Card>
          ))}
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

          <Button to={ROUTE_PATHS.oarbit} variant="ghost">
            See the assistant
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'SolutionsPage';

export default Page;
