import { type FC, useMemo } from 'react';

// components
import CodeBlock from '@/platform/components/CodeBlock';
import Panel from '@/platform/components/Panel';
import Section from '@/platform/components/Section';

// styles
import styles from './GuidelinesSection.module.css';

// utilities
import createTokensCss from '@/platform/utilities/createTokensCss';
import createTokensJson from '@/platform/utilities/createTokensJson';

const GuidelinesSection: FC = () => {
  const tokensCss = useMemo(() => createTokensCss(), []);
  const tokensJson = useMemo(() => createTokensJson(), []);

  return (
    <Section
      id="guidelines"
      lead="The written rules behind everything above, and the tokens the whole site is drawn with."
      size="title"
      title="Guidelines"
    >
      <Panel title="The mark">
        <div className={styles.prose}>
          <p>
            The mark is a vessel’s hull seen from above, with the bow at the top, drawn as a network of connected nodes.
            The hull is the boat and the nodes are what Oarbit knows about it. The orange node is the answer you need
            right now.
          </p>

          <ul>
            <li>The bow always points up. Never rotate or mirror the mark.</li>
            <li>There is one orange node, always on the right at the widest point.</li>
            <li>The wordmark is DM Sans SemiBold, converted to outlines, so no font is needed to use the logo.</li>
          </ul>
        </div>
      </Panel>

      <Panel title="Choosing a logo file">
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>White or very light background</td>
              <td>Full colour</td>
            </tr>
            <tr>
              <td>Navy or another dark background</td>
              <td>Reversed</td>
            </tr>
            <tr>
              <td>Embroidery, vinyl, two-colour print</td>
              <td>Flat</td>
            </tr>
            <tr>
              <td>One-colour print, engraving, stamps</td>
              <td>Mono navy, black or white</td>
            </tr>
            <tr>
              <td>Phone, tablet and on-board launcher</td>
              <td>App icon: the navy mark on white</td>
            </tr>
          </tbody>
        </table>
      </Panel>

      <Panel title="Clear space and size">
        <div className={styles.prose}>
          <ul>
            <li>Keep clear space of at least one orange node on every side. That is a fifth of the mark’s height.</li>
            <li>Minimum height of the mark: 24px on screen, 8mm in print.</li>
            <li>Minimum height of the horizontal logo: 32px on screen, 10mm in print.</li>
            <li>The app icon is always the full-colour navy mark on a white tile, never the light blue version.</li>
            <li>Favicons are the exception. They use the mark alone, down to 16px.</li>
          </ul>

          <p>Every SVG is cropped to the edge of the artwork with no built-in margin. Add the clear space yourself.</p>
        </div>
      </Panel>

      <Panel title="Voice">
        <div className={styles.prose}>
          <p>Write like a calm, experienced crew member.</p>

          <ul>
            <li>Say what to do first, then why. “Close the seacock, then open the strainer.”</li>
            <li>Use the boat’s own words (seacock, bilge, shore power) and explain the rare ones.</li>
            <li>Say where an answer came from, and say plainly when Oarbit isn’t sure.</li>
            <li>Never joke about safety.</li>
          </ul>
        </div>
      </Panel>

      <Panel
        note="Roro is the language model that powers Oarbit. The name is the Māori word for brain."
        title="Roro, the model inside Oarbit"
      >
        <div className={styles.prose}>
          <ul>
            <li>
              Oarbit is the product and Roro is the technology inside it. On anything a boat owner sees, Oarbit leads.
            </li>
            <li>
              Use Roro where the model itself is the subject: technical documents, model cards, release notes and
              developer material.
            </li>
            <li>
              When both logos appear together, put Oarbit first, at the larger size, with Roro no taller than
              three-quarters of it.
            </li>
            <li>Leave at least two orange nodes of space between them. Never join them into one lockup.</li>
            <li>
              Roro’s orange node always sits at the centre of the ring. Never move it, recolour the ring, or add more
              nodes.
            </li>
            <li>
              Clear space around the Roro mark is one orange node on every side. The minimum size is 16px on screen and
              6mm in print.
            </li>
          </ul>
        </div>
      </Panel>

      <Panel
        note="The blueprint stands for Oarbit Systems. Oarbit and Roro each wear their own mark."
        title="The blueprint, and which mark to use"
      >
        <div className={styles.prose}>
          <p>
            The blueprint drawing is the company mark. Use it wherever the subject is Oarbit Systems rather than one of
            the things it makes: the masthead, the favicon, a cover, a letterhead.
          </p>

          <ul>
            <li>Oarbit Systems, the company, is the blueprint.</li>
            <li>Oarbit, the on-board assistant, is the Oarbit logo.</li>
            <li>Roro, the model inside it, is the Roro logo.</li>
          </ul>

          <p>
            Use the line drawing: navy on light grounds, white on navy. Give it room — at 240px or 60mm tall and up for
            a start-up screen, a website hero, a manual cover or a poster, below which its fine lines start to go. The
            masthead is the one place it runs smaller, and there it is set beside the company name rather than left to
            carry it alone.
          </p>

          <p>Keep the blueprint well clear of the Oarbit or Roro logo, so the two never read as one mark.</p>
        </div>
      </Panel>

      <Panel title="Icons">
        <div className={styles.prose}>
          <p>
            Icons come from{' '}
            <a href="https://lucide.dev" rel="noreferrer" target="_blank">
              Lucide
            </a>
            , and only from Lucide: a 24px grid, 2px strokes and round line ends, drawn in ink or link. One set, so a
            screen never looks assembled from several. Never use the mark’s nodes as a generic icon, and never let an
            icon carry a meaning the words do not.
          </p>
        </div>
      </Panel>

      <Panel title="Avoid">
        <div className={styles.prose}>
          <ul className={styles.avoid}>
            <li>Stretching, rotating, outlining or adding shadows to the logo</li>
            <li>Recolouring the nodes, or moving the orange one</li>
            <li>Full colour on dark or busy photos: use reversed or mono white</li>
            <li>Retyping the wordmark in another font</li>
            <li>White text on orange: it is too weak to read at small sizes</li>
          </ul>
        </div>
      </Panel>

      <Panel
        note="The same tokens this site is drawn with, rendered from src/platform/constants. Paste either into a project to pick up the kit."
        title="Take the tokens"
      >
        <div className={styles.downloads}>
          <CodeBlock code={tokensCss} filename="tokens.css" />
          <CodeBlock code={tokensJson} filename="tokens.json" />
        </div>
      </Panel>
    </Section>
  );
};

GuidelinesSection.displayName = 'GuidelinesSection';

export default GuidelinesSection;
