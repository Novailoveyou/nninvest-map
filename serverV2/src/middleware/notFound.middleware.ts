import { HTTP_STATUS } from '@constants';
import { Response, Request, NextFunction } from 'express';

const notFound = (_req: Request, res: Response, _next: NextFunction) => {
  res.status(HTTP_STATUS.NOT_FOUND).send({
    code: HTTP_STATUS.NOT_FOUND,
    message: 'Страница не найдена',
  });
};

export { notFound };
