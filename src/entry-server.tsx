/** Build-time renderer: turns one URL into HTML (used by scripts/prerender.mjs). */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { headHtml, SEO, SITE_URL, absUrl } from './seo';
export { PATHS, ROUTES } from './routes';
