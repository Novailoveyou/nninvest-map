import { Router } from 'express';
import {
  getAvailableLandCategoriesController,
  getLandCategoryListController,
  createLandCategoryController,
  getLandCategoryByIdController,
  updateLandCategoryController,
  removeLandCategoryController,
} from '@controllers/landCategories.controller';

const landCategoriesRoute = Router();

landCategoriesRoute.get(`/available`, getAvailableLandCategoriesController);
landCategoriesRoute.get(`/list`, getLandCategoryListController);
landCategoriesRoute.get(`/:id`, getLandCategoryByIdController);
// TODO заменить по REST API
landCategoriesRoute.post(`/create`, createLandCategoryController);
landCategoriesRoute.post(`/:id/update`, updateLandCategoryController);
landCategoriesRoute.post(`/:id/remove`, removeLandCategoryController);

export { landCategoriesRoute };
