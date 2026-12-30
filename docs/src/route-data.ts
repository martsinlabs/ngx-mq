// Route middleware keeping pagination inside a line. Starlight chains every sidebar group, which
// would walk a reader from the last page of one line into the first page of the next.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { lineForPath } from './lines';

export const onRequest = defineRouteMiddleware(context => {
  const siteBase = import.meta.env.BASE_URL.replace(/\/$/, '');
  const route = context.locals.starlightRoute;
  const here = lineForPath(context.url.pathname, siteBase);
  const { prev, next } = route.pagination;
  route.pagination = {
    prev: prev !== undefined && lineForPath(prev.href, siteBase) === here ? prev : undefined,
    next: next !== undefined && lineForPath(next.href, siteBase) === here ? next : undefined,
  };
});
