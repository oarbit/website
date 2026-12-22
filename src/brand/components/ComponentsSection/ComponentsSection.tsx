import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Caption from '@/platform/components/Caption';
import Card from '@/platform/components/Card';
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';
import WaitingListForm from '@/platform/components/WaitingListForm';

// enums
import { GlyphEnum } from '@/platform/enums';

// constants
import { ROUTE_PATHS } from '@/platform/constants';
import LayoutPanel from '@/brand/components/LayoutPanel';
import LogoPanel from '@/brand/components/LogoPanel';
import RoroPanel from '@/brand/components/RoroPanel';

// styles
import styles from './ComponentsSection.module.css';

/**
 * Every component here is the one the rest of the site is built from, rendered
 * live rather than redrawn, so the kit cannot drift away from the product.
 */
const ComponentsSection: FC = () => (
  <Section
    divider
    id="components"
    lead="Each component is a React unit in src/platform/components, styled with its own CSS module and drawing only on the tokens. These are the live components, not pictures of them, and they follow the switch in the masthead."
    size="title"
    title="Components"
  >
    <Panel
      note="src/platform/components/Logo/ · Pick the version by background: full colour on light, reversed on dark, flat or mono where gradients cannot be printed."
      title="Logo"
    >
      <div className={styles.stage}>
        <LogoPanel />
      </div>
    </Panel>

    <Panel
      note="src/platform/components/Logo/ · Oarbit leads, Roro follows at no more than three-quarters of its height, never in one lockup. Leave at least two orange nodes between them."
      title="Roro"
    >
      <div className={styles.stage}>
        <RoroPanel />
      </div>
    </Panel>

    <Panel
      note="src/platform/components/Header/ · Three sections: the company mark left, the menu pushed right, the colour scheme after it. Products and Solutions open a pane whose detail panel follows the pointer and the focus. Below bp-md the menu and the scheme move into the drawer behind a burger button."
      title="Header"
    >
      <Caption>Live at the top of this page. Narrow the window past 960px to see the links fold away.</Caption>
    </Panel>

    <Panel
      note="src/platform/components/Button/ · One primary button per view. Labels are verbs in sentence case. Minimum height 48px. Orange is never a button colour."
      title="Button"
    >
      <div className={styles.buttons}>
        <div className={`${styles.panel} ${styles.light}`}>
          <div className={styles.row}>
            <Button>Get early access</Button>
            <Button variant="secondary">See how it works</Button>
            <Button size="small" variant="secondary">
              Small
            </Button>
          </div>

          <Caption>Primary: ocean, one per view. Secondary: an ink outline. Focus: the amber ring.</Caption>
        </div>

        <div className={`${styles.panel} ${styles.dark}`}>
          <div className={styles.row}>
            <Button variant="onNavy">Get early access</Button>
            <Button variant="ghost">See how it works</Button>
          </div>

          <Caption onNavy>On navy: a white primary and a white outline beside it.</Caption>
        </div>
      </div>
    </Panel>

    <Panel
      note="src/platform/components/Card/ · Surface, a 1px line border, radius-md and shadow-card, on a surface-raised section. Title in web-h3, text in ink-muted. Step numbers use accent-text."
      title="Card"
    >
      <div className={`${styles.stage} ${styles.raised}`}>
        <div className={styles.cards}>
          <Card icon={GlyphEnum.Offline} title="Works away from signal">
            <p>Roro runs on the device on board, so answers keep coming far from signal.</p>
          </Card>

          <Card eyebrow="Step 3" title="Log what you fixed">
            <p>Every job goes into the maintenance log, ready for the next owner or survey.</p>
          </Card>

          <Card
            icon={GlyphEnum.Book}
            linkLabel="See the assistant"
            linkTo={ROUTE_PATHS.solutions}
            title="Your manuals, understood"
          >
            <p>Ask in plain words and get the steps from your own engine and equipment manuals.</p>
          </Card>
        </div>
      </div>
    </Panel>

    <Panel
      note="src/platform/components/WaitingListForm/ · Labels above fields; fields 48px tall with a 1.5px ink-muted border and radius-sm. Errors say what to do, in words, with an icon, and are linked to the field."
      title="WaitingListForm"
    >
      <div className={styles.stage}>
        <WaitingListForm />
        <Caption>Submit it empty to see how an error is said.</Caption>
      </div>
    </Panel>

    <Panel
      note="src/platform/components/Section/ · Content is centred, at most content-max wide. 12 columns on desktop, 8 on tablet, 4 on phones."
      title="Layout"
    >
      <div className={styles.stage}>
        <LayoutPanel />
      </div>
    </Panel>

    <Panel
      note="src/platform/components/Footer/ · Navy, with the reversed logo, the sitemap and the Powered by Roro credit. This is the one place on a public page where the Roro logo appears by default."
      title="Footer"
    >
      <Caption>Live at the foot of this page.</Caption>
    </Panel>
  </Section>
);

ComponentsSection.displayName = 'ComponentsSection';

export default ComponentsSection;
