import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

// components
import App from '@/containers/App';

// styles
import '@/global.css';

export function onDOMContentLoaded(): void {
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    console.error(`failed to find "root" element to render react app`);

    return;
  }

  createRoot(rootElement).render(createElement(App));
}

window.addEventListener('DOMContentLoaded', onDOMContentLoaded);
