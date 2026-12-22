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

const DESCRIPTION = 'The things Oarbit Systems builds for boats: Oarbit, the on-board assistant.';

const Page: FC = () => {
  usePageMeta('Products', DESCRIPTION);

  const section = MENU_SECTIONS.find(({ to }) => to === ROUTE_PATHS.products);

  return (
    <>
      <Hero
        eyebrow="Products"
        illustration
        lead="What we build for the boat itself: hardware and software that goes aboard and earns its place there."
        title="Built to go on board"
      />

      <Section
        lead="One today, and the shape of the rest. Everything we build answers from the boat’s own documents and says where the answer came from."
        title="What we make"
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
        lead="Oarbit is still being built, with owners who look after their own boats. Leave an address and we will write before it launches."
        title="Get early access"
        tone="navy"
      >
        <div className={styles.actions}>
          <Button to={ROUTE_PATHS.contact} variant="onNavy">
            Join the waiting list
          </Button>

          <Button to={ROUTE_PATHS.solutions} variant="ghost">
            The intelligence behind it
          </Button>
        </div>
      </Section>
    </>
  );
};

Page.displayName = 'ProductsPage';

export default Page;
