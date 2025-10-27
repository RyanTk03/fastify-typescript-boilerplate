import { type FastifyPluginCallback } from 'fastify';
import { todoRoutes } from '../routes/todo';

const router: FastifyPluginCallback = (fastify) => {
  fastify.register(todoRoutes, { prefix: '/todo' });
};

export default router;
