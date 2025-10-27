import { RouteHandler } from 'fastify';

export const defineHandlers = <T extends Record<string, RouteHandler>>(c: T): T => {
  return c;
};
