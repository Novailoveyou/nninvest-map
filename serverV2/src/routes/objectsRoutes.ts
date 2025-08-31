import { Router } from 'express';
import {
  getLandTentureController,
  getTypeAreasController,
  getOwnershipTypesController,
  getIndustryController,
  getDistancesController,
  getAreasController,
  getInvestmentController,
  getSumInvestmentController,
  getLandCategoriesController,
  getListController,
  getByIdController,
  getPhotoByIdController,
  getAllObjectsController,
  getObjectsByIdController,
} from '@controllers/object.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const objectRoute = Router();

objectRoute.get('/available-land-tenures', getLandTentureController);
objectRoute.get('/available-types', getTypeAreasController);
objectRoute.get('/available-ownership-types', getOwnershipTypesController);
objectRoute.get('/available-industries', getIndustryController);
objectRoute.get('/available-distances', getDistancesController);
objectRoute.get('/available-areas', getAreasController);
objectRoute.get('/available-additional-investment', getInvestmentController);
objectRoute.get('/available-sumInvests', getSumInvestmentController);
objectRoute.get('/available-land-categories', getLandCategoriesController);
objectRoute.get('/list', isAuthMiddleware, getListController); // TODO доделать
objectRoute.get('/photo/:photoId', getPhotoByIdController);
objectRoute.get('/all-objects', getAllObjectsController);
objectRoute.get('/getobjects/:id', isAuthMiddleware, getObjectsByIdController); // TODO исправить роут
objectRoute.get('/:id', isAuthMiddleware, getByIdController);

// FIXME исправить методы
objectRoute.post('/upload-photo', isAuthMiddleware);
objectRoute.post('/upload', isAuthMiddleware);
objectRoute.post('/getobjects', isAuthMiddleware); // TODO исправить роут
objectRoute.post('/create', isAuthMiddleware);
objectRoute.post('/:id/update', isAuthMiddleware);
objectRoute.post('/:id/remove', isAuthMiddleware);

export { objectRoute };
