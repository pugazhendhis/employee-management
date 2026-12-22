import { NextFunction, Request, Response } from 'express';
import AppError from '../errors/AppError';
import logger from '../logger/logger';
import { ZodError } from 'zod';

export default function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    req.log.warn(
      {
        statusCode: err.statusCode,
        message: err.message,
      },
      'Application error',
    );

    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  if (err instanceof ZodError) {
    req.log.warn(
      {
        issues: err.issues,
      },
      'Validation failed',
    );

    return res.status(400).json({
      message: 'Validation failed',
      errors: err.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  req.log.error(err, 'Unhandled exception');

  return res.status(500).json({
    message: 'Internal Server Error',
  });
}
