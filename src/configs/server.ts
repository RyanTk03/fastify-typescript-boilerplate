import { type FastifyInstance } from 'fastify';
import router from '../plugins/router';
import { HttpException } from '../libs/httpException';
import { authenticate } from '../helpers/authenticationUtils';

export const configServer = (server: FastifyInstance) => {
  // error handler
  server.setErrorHandler((fastifyError, req, res) => {
    const error = HttpException.from(fastifyError);

    if (process.env.NODE_ENV === 'development') {
      req.log.error(error, 'Exception thrown');
    }

    res.send(error);
  });

  // decorate server process
  server.decorate('authenticate', authenticate);

  // hooks

  // validations

  // plugins
  server.register(router, { prefix: '/api/v0/' }); // routes handlers
};
