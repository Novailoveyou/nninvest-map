import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';
import {
  getOwnershipList,
  getByIdOwnership,
  createOwnership,
  updateOwnership,
  removeOwnership,
  getAvailableOwnership,
} from '@services/ownership.service';

const getAvailableOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const items = await getAvailableOwnership();
  res.status(HTTP_STATUS.OK).json({ data: items });
};

/**
 * Список
 */
const getListOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';

  const { items, totalCount } = await getOwnershipList(filter);
  res.status(HTTP_STATUS.OK).send({ data: { items, totalCount } });
};
const getByIdOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const ownership = await getByIdOwnership(id);

  res.status(HTTP_STATUS.OK).send({ data: ownership });
};
const createOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title } = req.body;

  if (!title || typeof title !== 'object' || Object.keys(title).length === 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поле title обязательно и должно быть объектом с локализациями',
    );
  }

  const created = await createOwnership(title);

  res.status(HTTP_STATUS.CREATED).send({
    message: `Форма собственности с id: ${created.id} успешно создана`,
    data: created,
  });
};

const updateOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title } = req.body;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметры id обязательный');
  }

  if (!title || typeof title !== 'object' || Object.keys(title).length === 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Параметр title не указан или указан неправильно',
    );
  }

  const updated = await updateOwnership(id, title);

  res.status(HTTP_STATUS.OK).send({
    message: `Форма собственности с id: ${updated.id} успешно обновлена`,
    data: updated,
  });
};

const removeOwnershipController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  await removeOwnership(id);

  res
    .status(HTTP_STATUS.OK)
    .send({ message: `Форма собственности с id ${id} удалена` });
};

export {
  getListOwnershipController,
  getByIdOwnershipController,
  createOwnershipController,
  updateOwnershipController,
  removeOwnershipController,
  getAvailableOwnershipController,
};
