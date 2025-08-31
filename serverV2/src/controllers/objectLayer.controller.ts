import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';
import {
  getObjectLayerList,
  getByIdObjectLayer,
  createObjectLayer,
  updateObjectLayer,
  removeObjectLayer,
  getAvailableObjectLayers,
} from '@services/objectLayer.service';
import { ILanguageEntity } from '@app-types';

const getAvailableObjectLayersController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const items = await getAvailableObjectLayers();
  res.status(HTTP_STATUS.OK).json(items);
};

const getListObjectLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';

  try {
    const { items, totalCount } = await getObjectLayerList(filter);
    res.status(HTTP_STATUS.OK).send({ items, totalCount });
  } catch (error) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Ошибка при получении списка слоёв объектов',
    );
  }
};

const getByIdObjectLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const item = await getByIdObjectLayer(id);

  res.status(HTTP_STATUS.OK).send(item);
};

const createObjectLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title } = req.body as { title: ILanguageEntity };

  if (!title || typeof title !== 'object' || Object.keys(title).length === 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поле title обязательно и должно быть объектом с локализациями',
    );
  }

  const created = await createObjectLayer(title);

  res.status(HTTP_STATUS.CREATED).send(created);
};

const updateObjectLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title } = req.body as { title: ILanguageEntity };

  if (
    !id ||
    !title ||
    typeof title !== 'object' ||
    Object.keys(title).length === 0
  ) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Параметры id и title обязательны и должны быть валидными',
    );
  }

  const updated = await updateObjectLayer(id, title);

  res.status(HTTP_STATUS.OK).send(updated);
};

const removeObjectLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  await removeObjectLayer(id);

  res
    .status(HTTP_STATUS.OK)
    .send({ message: `Слой объекта с id ${id} удалён` });
};

export {
  getListObjectLayerController,
  getByIdObjectLayerController,
  createObjectLayerController,
  updateObjectLayerController,
  removeObjectLayerController,
  getAvailableObjectLayersController,
};
