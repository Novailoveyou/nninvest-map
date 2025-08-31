import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { getLanguageList } from '@services/language.service';

const getLanguageListController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const client =
    typeof req.query.client === 'string' ? req.query.client : 'khv';

  const items = getLanguageList(client);

  res.status(HTTP_STATUS.OK).json({ data: items });
};

export { getLanguageListController };
