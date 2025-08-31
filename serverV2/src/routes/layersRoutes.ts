import { Router } from 'express';
import {
  getLayerListController,
  getByIdLayerController,
  createLayerController,
  updateLayerController,
  removeLayerController,
  getInfoLayerController,
} from '@controllers/layer.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const layersRoute = Router();

layersRoute.get('/list', isAuthMiddleware, getLayerListController);
layersRoute.get('/:id', getByIdLayerController);
layersRoute.post('/create', isAuthMiddleware, createLayerController);
// TODO исправить методы
layersRoute.post('/:id/update', isAuthMiddleware, updateLayerController);
layersRoute.post('/:id/remove', isAuthMiddleware, removeLayerController);
// TODO переделать на гет !! Доработать!!
layersRoute.post('/info', isAuthMiddleware, getInfoLayerController);
export { layersRoute };
