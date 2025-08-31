import { Router } from 'express';
import {
  getAvailableLandTenuresController,
  getLandTenureListController,
  createLandTenureController,
  updateLandTenureController,
  getLandTenureByIdController,
  removeLandTenureController,
} from '@controllers/landTenures.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const landTenuresRoute = Router();

landTenuresRoute.get(`/available`, getAvailableLandTenuresController);
landTenuresRoute.get(`/list`, getLandTenureListController);
landTenuresRoute.get(`/:id`, getLandTenureByIdController);
landTenuresRoute.post(`/create`, isAuthMiddleware, createLandTenureController);
// TODO поправить методы
landTenuresRoute.post(
  `/:id/update`,
  isAuthMiddleware,
  updateLandTenureController,
);
landTenuresRoute.post(
  `/:id/remove`,
  isAuthMiddleware,
  removeLandTenureController,
);

export { landTenuresRoute };
