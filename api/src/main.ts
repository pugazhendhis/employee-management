import logger from './logger/logger';
import { bootstrap } from './bootstrap';

bootstrap().catch((error) => {
  logger.fatal(error, 'Application failed to start');
  process.exit(1);
});
