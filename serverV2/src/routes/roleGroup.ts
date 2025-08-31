import { Router } from 'express';
import {
  getListRoleGroupController,
  getByIdRoleGroupController,
  createRoleGroupController,
  updateRoleGroupController,
  removeRoleGroupController,
} from '@controllers/roleGroup.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const roleGroupRoute = Router();

roleGroupRoute.get('/list', getListRoleGroupController);
roleGroupRoute.get('/:id', getByIdRoleGroupController);
roleGroupRoute.post('/create', isAuthMiddleware, createRoleGroupController);
// TODO id должен быть в body запроса
roleGroupRoute.post('/:id/update', isAuthMiddleware, updateRoleGroupController);
// TODO id должен быть в body запроса
roleGroupRoute.post('/:id/remove', isAuthMiddleware, removeRoleGroupController);

export { roleGroupRoute };
