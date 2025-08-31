import { HTTP_STATUS } from '@constants';
import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
import { ApiError } from '@utils';

const errorHandlerMiddleware: ErrorRequestHandler = (
  err: ApiError | { name: string; code: string; message: string },
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err.name === 'ValidationError') {
    res.status(HTTP_STATUS.BAD_REQUEST).send({
      code: HTTP_STATUS.BAD_REQUEST,
      message: err.message || 'Internal server error',
    });
    return;
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    res.status(HTTP_STATUS.UNAUTHORIZED).send({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: err.message || 'Invalid or expired token',
    });
    return;
  }

  if (err.code === 11000) {
    res.status(HTTP_STATUS.CONFLICT).send({
      code: HTTP_STATUS.CONFLICT,
      message: err.message || 'Email already exists',
    });
    return;
  }

  if (err instanceof ApiError) {
    res.status(err.code).send({
      code: err.code,
      message: err.message,
    });

    return;
  }

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
    code: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message: 'Internal Server Error v2',
  });
};

export { errorHandlerMiddleware };
