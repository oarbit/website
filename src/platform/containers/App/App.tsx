import { type FC, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

// components
import SiteLayout from '@/platform/components/SiteLayout';

// constants
import { ROUTE_PATHS } from '@/platform/constants';

// pages
import BrandPage from '@/brand';
import ContactPage from '@/contact';
import HomePage from '@/home';
import NotFoundPage from '@/notFound';
import OarbitPage from '@/oarbit';
import ProductsPage from '@/products';
import RoroPage from '@/roro';
import SolutionsPage from '@/solutions';

// providers
import StoreProvider from '@/platform/providers/StoreProvider';

// types
import type { Props } from './types';

// utilities
import createStore from '@/platform/utilities/createStore';
import createTokensCss from '@/platform/utilities/createTokensCss';

const App: FC<Props> = ({ logger }) => {
  /*
   * The store is a vanilla store held in context rather than a module, so it is
   * created once for this instance and never shared with another.
   */
  const [store] = useState(() => createStore({ logger }));
  /*
   * The tokens are rendered from the same source the brand page offers for
   * copying, so the site can never draw with values a consumer would not get.
   */
  const tokensCss = useMemo(() => createTokensCss(), []);

  return (
    <StoreProvider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <style>{tokensCss}</style>

        <Routes>
          <Route element={<SiteLayout />}>
            <Route element={<HomePage />} index />
            <Route element={<ProductsPage />} path={ROUTE_PATHS.products} />
            <Route element={<OarbitPage />} path={ROUTE_PATHS.oarbit} />
            <Route element={<SolutionsPage />} path={ROUTE_PATHS.solutions} />
            <Route element={<RoroPage />} path={ROUTE_PATHS.roro} />
            <Route element={<ContactPage />} path={ROUTE_PATHS.contact} />
            <Route element={<BrandPage />} path={ROUTE_PATHS.brand} />
            <Route element={<NotFoundPage />} path="*" />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
};

App.displayName = 'App';

export default App;
