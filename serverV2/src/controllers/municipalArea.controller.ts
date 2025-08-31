import { Request, Response } from 'express';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';
import {
  getAllMunicipalAreas,
  getMunicipalAreaList,
  createMunicipalArea,
  updateMunicipalArea,
  getMunicipalAreaById,
  removeMunicipalArea,
} from '@services/municipalArea.service';

const getAvailableMunicipalAreasController = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const items = await getAllMunicipalAreas();
  res.status(HTTP_STATUS.OK).json({ data: items });
};

const getMunicipalAreaListController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';
  const { items, totalCount } = await getMunicipalAreaList(filter);
  res.status(HTTP_STATUS.OK).json({ data: { items, totalCount } });
};

const createMunicipalAreaController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title, areaContacts } = req.body;
  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }

  // TODO добавить message
  const created = await createMunicipalArea(title, areaContacts);
  res.status(HTTP_STATUS.CREATED).json({ data: created });
};

const updateMunicipalAreaController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title, areaContacts } = req.body;

  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }

  const updated = await updateMunicipalArea(id, title, areaContacts);
  res.status(HTTP_STATUS.OK).json({ data: updated });
};

const getMunicipalAreaByIdController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const area = await getMunicipalAreaById(id);
  res.status(HTTP_STATUS.OK).json({ data: area });
};

const removeMunicipalAreaController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  await removeMunicipalArea(id);
  res.status(HTTP_STATUS.OK).json({ message: `Муниципалитет ${id} удалён` });
};

export {
  getAvailableMunicipalAreasController,
  getMunicipalAreaListController,
  createMunicipalAreaController,
  updateMunicipalAreaController,
  getMunicipalAreaByIdController,
  removeMunicipalAreaController,
};
