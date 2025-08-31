import { Router } from 'express';
import {
  getListObjectLayerController,
  getByIdObjectLayerController,
  createObjectLayerController,
  updateObjectLayerController,
  removeObjectLayerController,
  getAvailableObjectLayersController,
} from '@controllers/objectLayer.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const objectLayerRoute = Router();

objectLayerRoute.get('/available', getAvailableObjectLayersController);
objectLayerRoute.get('/list', getListObjectLayerController);
objectLayerRoute.get('/:id', getByIdObjectLayerController);
// TODO поправить методы REST
objectLayerRoute.post('/create', isAuthMiddleware, createObjectLayerController);
objectLayerRoute.post(
  '/:id/update',
  isAuthMiddleware,
  updateObjectLayerController,
);
objectLayerRoute.post(
  '/:id/remove',
  isAuthMiddleware,
  removeObjectLayerController,
);

export { objectLayerRoute };
