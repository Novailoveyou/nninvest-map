import { Request, Response } from 'express';
import {
  getAvailableLandTenures,
  getLandTenureList,
  createLandTenure,
  updateLandTenure,
  getLandTenureById,
  removeLandTenure,
} from '@services/landTenures.service';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';

const getAvailableLandTenuresController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const items = await getAvailableLandTenures();
  res.status(HTTP_STATUS.OK).send({ data: items });
};
const getLandTenureListController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';

  const result = await getLandTenureList(filter);

  res.status(HTTP_STATUS.OK).send({ data: { ...result } });
};

const createLandTenureController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title } = req.body;

  if (!title) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поле title является обязательным',
    );
  }

  const item = await createLandTenure(title);

  res.status(HTTP_STATUS.CREATED).send({ data: item });
};

const updateLandTenureController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title } = req.body;

  if (!title) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поле title является обязательным',
    );
  }

  const updated = await updateLandTenure(id, title);

  res.status(HTTP_STATUS.OK).send(updated);
};

const getLandTenureByIdController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const item = await getLandTenureById(id);

  res.status(HTTP_STATUS.OK).send({ data: item });
};

const removeLandTenureController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  await removeLandTenure(id);

  res
    .status(HTTP_STATUS.OK)
    .send({ message: `Форма собственности c id: ${id} удалена` });
};

export {
  getAvailableLandTenuresController,
  getLandTenureListController,
  createLandTenureController,
  updateLandTenureController,
  getLandTenureByIdController,
  removeLandTenureController,
};
