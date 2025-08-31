import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import {
  getAllCategories,
  getCategoryGroups,
  getCategoriesByGroup,
  createCategory,
  updateCategory,
  getCategoryById,
  removeCategory,
  getFilteredObjects,
  getCategoryChildIds,
} from '@services/category.service';
import {
  ICategory,
  ICategoryDocument,
  IGetFilteredObjectsOptions,
  TCategoryFilters,
} from '@app-types';

const getAllCategoriesController = async (_req: Request, res: Response) => {
  const items = await getAllCategories();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getCategoryGroupsController = async (req: Request, res: Response) => {
  const { pageSize, pageNo, language, showRemove } = req.query;
  const items = await getCategoryGroups(
    Number(pageSize),
    Number(pageNo),
    String(language),
    showRemove === 'true',
  );
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getCategoriesByGroupController = async (req: Request, res: Response) => {
  const { pageSize, pageNo, language, categoryGroupId, showRemove } = req.query;
  const items = await getCategoriesByGroup({
    pageSize: Number(pageSize),
    pageNo: Number(pageNo),
    language: String(language),
    groupId: categoryGroupId as string,
    showRemoved: showRemove === 'true',
  });
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getCategoryChildIdsController = async (req: Request, res: Response) => {
  const { parentId } = req.body;
  const ids = await getCategoryChildIds(parentId);
  res.status(HTTP_STATUS.OK).send({ data: ids });
};

const getCategoryByIdController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category = await getCategoryById(id);
  res.status(HTTP_STATUS.OK).send({ data: category });
};

const createCategoryController = async (req: Request, res: Response) => {
  const data: ICategory = req.body;
  const category: ICategoryDocument = await createCategory(data);
  res.status(HTTP_STATUS.CREATED).send(category);
};

const updateCategoryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData: ICategory = req.body;
  const updated = await updateCategory(id, updateData);
  res.status(HTTP_STATUS.OK).send(updated);
};

const removeCategoryController = async (req: Request, res: Response) => {
  const { id } = req.params;
  await removeCategory(id);
  res.status(HTTP_STATUS.OK).send({ message: 'Категория удалена' });
};

const getFilteredObjectsController = async (req: Request, res: Response) => {
  const filter = req.body as IGetFilteredObjectsOptions;

  // Приведение params к ожидаемому типу
  const result = await getFilteredObjects({
    ...filter,
    params: filter.params as TCategoryFilters,
  });

  res.status(HTTP_STATUS.OK).send(result);
};

export {
  getAllCategoriesController,
  getCategoryGroupsController,
  getCategoriesByGroupController,
  getCategoryChildIdsController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  removeCategoryController,
  getFilteredObjectsController,
};
