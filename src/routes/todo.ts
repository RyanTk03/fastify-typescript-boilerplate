import { type FastifyPluginCallback } from 'fastify';
import todoHandlers from '../handlers/todo';

export const todoRoutes: FastifyPluginCallback = (fastify) => {
  fastify.post('/', { preHandler: [fastify.authenticate] }, todoHandlers.new);
  fastify.get('/', todoHandlers.get);
  fastify.put('/', todoHandlers.update);
};
