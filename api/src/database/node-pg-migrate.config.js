const path = require('path');
require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
});

module.exports = {
  migrationDirectory: path.resolve(__dirname, 'migrations'),

  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
  },

  migrationsTable: 'pgmigrations',
};