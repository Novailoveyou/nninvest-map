import { Request, Response, NextFunction } from 'express';
import winston from 'winston';
import path from 'path';

const logDirectory = path.join(process.cwd(), 'logs');

const requestLogger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({
      filename: path.join(logDirectory, 'request.log'),
    }),
  ],
});
const logRequest = (req: Request, res: Response, next: NextFunction) => {
  requestLogger.info({
    method: req.method,
    url: req.originalUrl,
    timestamp: new Date().toISOString(),
    ip: req.ip,
    userAgent: req.headers['user-agent'],
    query: req.query,
    body: req.body,
    params: req.params,
  });

  next();
};

export { logRequest };
