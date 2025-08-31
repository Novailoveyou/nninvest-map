import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { initDB } from '@services/db.service';

const initDBController = async (req: Request, res: Response) => {
  try {
    await initDB();
    res.status(HTTP_STATUS.OK).send('Hello world!');
  } catch (err) {
    res.send(err);
  }
};
const initCustomController = (req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).send('Hello world!');
};

export { initDBController, initCustomController };
