import app from './app';
import config from './config/config';
import logger from './logger/logger';
import pool from './database/pool';

export async function bootstrap() {
  logger.info({
    host: config.database.host,
    port: config.database.port,
    user: config.database.username,
    database: config.database.name,
  });
  await pool.query('SELECT NOW()');

  logger.info('Connected to PostgreSQL');

  const server = app.listen(config.server.port, () => {
    logger.info(
      {
        port: config.server.port,
        environment: config.environment,
      },
      'Server started successfully',
    );
  });

  process.on('SIGINT', async () => {
    logger.info('Closing PostgreSQL connection...');

    await pool.end();

    logger.info('PostgreSQL disconnected');

    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    logger.info('Closing PostgreSQL connection...');

    await pool.end();

    logger.info('PostgreSQL disconnected');

    process.exit(0);
  });

  server.on('error', (error) => {
    logger.fatal(error, 'Server startup failed');
    process.exit(1);
  });
}
