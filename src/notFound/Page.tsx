import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Hero from '@/platform/components/Hero';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// hooks
import usePageMeta from '@/platform/hooks/usePageMeta';

const DESCRIPTION = 'That page is not here.';

const Page: FC = () => {
  usePageMeta('Page not found', DESCRIPTION);

  return (
    <Hero
      lead="The address you followed is not part of this site. The pages above will get you back on course."
      title="Off the chart"
    >
      <Button to={ROUTE_PATHS.home} variant="onNavy">
        Back to the home page
      </Button>
    </Hero>
  );
};

Page.displayName = 'NotFoundPage';

export default Page;
