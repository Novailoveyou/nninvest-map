import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';
import {
  getAvailableIndustries,
  getIndustryList,
  createIndustry,
  updateIndustry,
  getIndustryById,
  removeIndustry,
} from '@services/industry.service';

const getAvailableIndustriesController = async (
  req: Request,
  res: Response,
) => {
  const items = await getAvailableIndustries();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getIndustryListController = async (req: Request, res: Response) => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';
  const result = await getIndustryList(filter);
  res.status(HTTP_STATUS.OK).send({ data: { ...result } });
};

const createIndustryController = async (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }
  const item = await createIndustry(title);
  res.status(HTTP_STATUS.CREATED).send({ data: item });
};

const updateIndustryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }
  const item = await updateIndustry(id, title);
  res.status(HTTP_STATUS.OK).send({ data: item });
};

const getIndustryByIdController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'ID обязателен');
  }
  const item = await getIndustryById(id);
  res.status(HTTP_STATUS.OK).send({ data: item });
};

const removeIndustryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  await removeIndustry(id);
  res.status(HTTP_STATUS.OK).send({ message: `Категория id: ${id} удалена` });
};

export {
  getAvailableIndustriesController,
  getIndustryListController,
  createIndustryController,
  updateIndustryController,
  getIndustryByIdController,
  removeIndustryController,
};
