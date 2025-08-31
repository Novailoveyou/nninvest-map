import { Router } from 'express';
import {
  getAllCategoriesController,
  getCategoryGroupsController,
  getCategoriesByGroupController,
  getCategoryChildIdsController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  removeCategoryController,
  getFilteredObjectsController,
} from '@controllers/category.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const categoryRoute = Router();

categoryRoute.get('/category-groups/list', getCategoryGroupsController);
categoryRoute.get('/categories', getAllCategoriesController);
categoryRoute.get('/categories/list', getCategoriesByGroupController);
categoryRoute.get('/category/:id', getCategoryByIdController);

// TODO поправить методы REST
categoryRoute.post('/objects', isAuthMiddleware, getFilteredObjectsController);
categoryRoute.post(
  '/categories-child-by-parent-id',
  isAuthMiddleware,
  getCategoryChildIdsController,
);
categoryRoute.post(
  '/categories/create',
  isAuthMiddleware,
  createCategoryController,
);
categoryRoute.post(
  '/category/:id/update',
  isAuthMiddleware,
  updateCategoryController,
);
categoryRoute.post(
  '/category/:id/remove',
  isAuthMiddleware,
  removeCategoryController,
);

export { categoryRoute };
