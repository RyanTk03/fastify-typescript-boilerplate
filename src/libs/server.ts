import fastify from 'fastify';
import { logger } from './logger';
import { configServer } from '../configs/server';

export const buildServer = () => {
  const server = fastify({
    logger: logger,
  });

  configServer(server);

  return server;
};
