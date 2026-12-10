import { renderToString } from 'react-dom/server';
import App from './App';
import { Route } from './lib/routes';

export { ROUTES, absoluteUrl, alternates } from './lib/routes';
export { deadlinesCalendar } from './lib/ics';

/** Renders one page to HTML. Used only at build time by scripts/prerender.mjs. */
export function render(route: Route) {
  return renderToString(<App initialRoute={route} />);
}
