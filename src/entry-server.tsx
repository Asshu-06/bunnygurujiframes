import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { getPageMeta, prerenderPaths } from './seo';

export { prerenderPaths };

export function render(path: string) {
  return {
    appHtml: renderToString(<StaticRouter location={path}><App /></StaticRouter>),
    meta: getPageMeta(path),
  };
}
