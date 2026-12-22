import { useEffect } from 'react';

const SITE_NAME = 'Oarbit';

/**
 * A single page application keeps one document, so the title and description
 * have to be set as each page renders. Without this every address shares the
 * title in index.html, in a browser tab, a bookmark and a search result alike.
 * @param {string} title - the page's title, which is suffixed with the site name.
 * @param {string} description - the page's meta description.
 * @returns {void}
 */
const usePageMeta = (title: string, description: string): void => {
  useEffect(() => {
    document.title = title === SITE_NAME ? SITE_NAME : `${title} · ${SITE_NAME}`;

    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [description, title]);
};

export default usePageMeta;
