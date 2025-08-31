import { Router } from 'express';
import {
  getAvailableIndustriesController,
  getIndustryListController,
  createIndustryController,
  updateIndustryController,
  getIndustryByIdController,
  removeIndustryController,
} from '@controllers/industry.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const industryRoute = Router();

industryRoute.get('/available', getAvailableIndustriesController);
industryRoute.get('/list', getIndustryListController);
industryRoute.get('/:id', getIndustryByIdController);
// TODO заменить методы
industryRoute.post('/create', isAuthMiddleware, createIndustryController);
industryRoute.post('/:id/update', isAuthMiddleware, updateIndustryController);
industryRoute.post('/:id/remove', isAuthMiddleware, removeIndustryController);

export { industryRoute };
