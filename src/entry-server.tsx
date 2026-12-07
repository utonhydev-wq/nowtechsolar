import { renderToString } from 'react-dom/server';
import App from './App';
import {
  ALL_SEO_ROUTES,
  buildStructuredDataGraph,
  resolveRouteFromPath,
} from './data/seoRoutes';

export function renderRoute(pathname: string): string {
  return renderToString(<App initialPath={pathname} />);
}

export { ALL_SEO_ROUTES, buildStructuredDataGraph, resolveRouteFromPath };
