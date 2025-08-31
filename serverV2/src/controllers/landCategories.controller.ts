import { Request, Response } from 'express';
import {
  getAvailableLandCategories,
  getLandCategoryList,
  createLandCategory,
  updateLandCategory,
  getLandCategoryById,
  removeLandCategory,
} from '@services/landCategory.service';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';

const getAvailableLandCategoriesController = async (
  req: Request,
  res: Response,
) => {
  const items = await getAvailableLandCategories();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getLandCategoryListController = async (req: Request, res: Response) => {
  const filter = typeof req.query.filter === 'string' ? req.query.filter : '';
  const result = await getLandCategoryList(filter);
  res.status(HTTP_STATUS.OK).send({ data: result });
};

const createLandCategoryController = async (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }
  const item = await createLandCategory(title);
  res.status(HTTP_STATUS.CREATED).send({ data: item });
};

const updateLandCategoryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  if (!title) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поле title обязательно');
  }
  const item = await updateLandCategory(id, title);
  res.status(HTTP_STATUS.OK).send({ data: item });
};

const getLandCategoryByIdController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'ID обязателен');
  }
  const item = await getLandCategoryById(id);
  res.status(HTTP_STATUS.OK).send({ data: item });
};

const removeLandCategoryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  await removeLandCategory(id);
  res.status(HTTP_STATUS.OK).send({ message: 'Земельная категория удалена' });
};

export {
  getAvailableLandCategoriesController,
  getLandCategoryListController,
  createLandCategoryController,
  updateLandCategoryController,
  getLandCategoryByIdController,
  removeLandCategoryController,
};
