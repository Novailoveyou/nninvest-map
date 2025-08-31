import { Router } from 'express';
import {
  getAvailableMunicipalAreasController,
  getMunicipalAreaListController,
  createMunicipalAreaController,
  updateMunicipalAreaController,
  getMunicipalAreaByIdController,
  removeMunicipalAreaController,
} from '@controllers/municipalArea.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const municipalAreaRoute = Router();

municipalAreaRoute.get('/available', getAvailableMunicipalAreasController);
municipalAreaRoute.get('/list', getMunicipalAreaListController);
municipalAreaRoute.get('/:id', getMunicipalAreaByIdController);
municipalAreaRoute.post(
  '/create',
  isAuthMiddleware,
  createMunicipalAreaController,
);
municipalAreaRoute.post(
  '/:id/update',
  isAuthMiddleware,
  updateMunicipalAreaController,
);
municipalAreaRoute.post(
  '/:id/remove',
  isAuthMiddleware,
  removeMunicipalAreaController,
);

/* TODO 'upload-photo' реализовать
municipalAreaRoute.post('upload-photo', ...)
formData, config, true - посмотреть что за параметры на фронте отсылаются
 */
export { municipalAreaRoute };
