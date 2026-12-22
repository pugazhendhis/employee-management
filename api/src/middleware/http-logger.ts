import pinoHttp from 'pino-http';
import logger from '../logger/logger';

const httpLogger = pinoHttp({
  logger,
});

export default httpLogger;
