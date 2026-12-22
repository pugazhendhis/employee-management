import errorHandler from './middleware/error-handler';
import AppError from './errors/AppError';
import express from 'express';
import * as path from 'path';
import httpLogger from './middleware/http-logger';
import pool from './database/pool';
import employeeRouter from './modules/employee/routes/employee.routes';

const app = express();

app.use(httpLogger);

app.use(express.json());
app.use('/api/employees', employeeRouter);

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/api', (req, res) => {
  throw new AppError(400, 'Sample application error');
});

app.get('/health', async (_req, res, next) => {
  try {
    const result = await pool.query('SELECT NOW()');

    res.json({
      status: 'UP',
      database: 'UP',
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    next(error);
  }
});

app.use((req, res, next) => {
  next(new AppError(404, `Route ${req.originalUrl} not found`));
});

app.use(errorHandler);
export default app;
