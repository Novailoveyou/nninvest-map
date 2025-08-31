import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';
import {
  getByIdSharedMap,
  createSharedMap,
  getByIdObjectEntity,
} from '@services/sharedMap.service';

const getByIdSharedMapController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const item = await getByIdSharedMap(id);

  res.status(HTTP_STATUS.OK).json({ data: item });
};

const getByIdObjectEntityController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const item = await getByIdObjectEntity(id);

  res.status(HTTP_STATUS.OK).json({ data: item });
};
const createSharedMapObjectController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const sharedMapId = await createSharedMap(req.body);
    res.status(HTTP_STATUS.OK).send({ data: sharedMapId });
  } catch (error) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Ошибка при создании или получении общего слоя карты',
    );
  }
};

export {
  getByIdSharedMapController,
  createSharedMapObjectController,
  getByIdObjectEntityController,
};
