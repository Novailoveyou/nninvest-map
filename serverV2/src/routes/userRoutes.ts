import { Router } from 'express';
import {
  createUserController,
  updatePasswordController,
  getUsersListController,
  getUserByIdController,
  updateUserController,
  removeUserController,
  activateUserController,
  deactivateUserController,
} from '@controllers/user.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const userRoute = Router();

userRoute.get('/operators/list', getUsersListController);
userRoute.get('/operators/:id', getUserByIdController);
userRoute.post('/operators/create', createUserController);
userRoute.post('/operators/:id/update', isAuthMiddleware, updateUserController);
userRoute.post(
  '/operators/:id/update-password',
  isAuthMiddleware,
  updatePasswordController,
);
// TODO заменить на DELETE и почему он работает как deactivate?
userRoute.post('/operators/:id/remove', isAuthMiddleware, removeUserController);
// TODO activate и deactivate можно заменить на 1 роут не вижу смысла от двух
userRoute.post(
  '/operators/:id/activate',
  isAuthMiddleware,
  activateUserController,
);
userRoute.post(
  '/operators/:id/deactivate',
  isAuthMiddleware,
  deactivateUserController,
);

export { userRoute };
