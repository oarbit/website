import { type FC } from 'react';

// components
import Hero from '@/platform/components/Hero';
import AssetsSection from '@/brand/components/AssetsSection';
import ColourSection from '@/brand/components/ColourSection';
import ComponentsSection from '@/brand/components/ComponentsSection';
import GuidelinesSection from '@/brand/components/GuidelinesSection';
import ScaleSection from '@/brand/components/ScaleSection';
import SectionNav from '@/brand/components/SectionNav';
import TypeSection from '@/brand/components/TypeSection';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

const DESCRIPTION =
  'The Oarbit brand kit: logo, colour, type, voice and the components the site is built from, with the tokens to take away.';

/**
 * The kit is the site. There is no separate guidelines document and no
 * checked-in tokens.css: the tokens live in src/platform/constants, this page is drawn
 * with them, and Guidelines offers the same values to copy.
 */
const Page: FC = () => {
  usePageMeta('Brand kit', DESCRIPTION);

  return (
    <>
      <Hero
        eyebrow="Brand kit"
        lead="Marks, colour, type, voice and the components that use them. Everything here is rendered from the repository itself, so there is no copy to keep in step."
        title="How Oarbit is drawn and written"
      />

      <SectionNav />

      <AssetsSection />
      <ColourSection />
      <TypeSection />
      <ScaleSection />
      <ComponentsSection />
      <GuidelinesSection />
    </>
  );
};

Page.displayName = 'BrandPage';

export default Page;
