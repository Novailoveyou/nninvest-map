import { Router } from 'express';
import {
  getByIdSharedMapController,
  createSharedMapObjectController,
  getByIdObjectEntityController,
} from '@controllers/sharedMap.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const sharedMapRoute = Router();

sharedMapRoute.get('/:id', getByIdSharedMapController);
sharedMapRoute.get('/object/:id', getByIdObjectEntityController);
sharedMapRoute.post(
  '/create-shared',
  isAuthMiddleware,
  createSharedMapObjectController,
);

export { sharedMapRoute };
