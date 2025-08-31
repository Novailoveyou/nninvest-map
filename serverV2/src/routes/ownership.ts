import { Router } from 'express';
import {
  getListOwnershipController,
  getByIdOwnershipController,
  createOwnershipController,
  updateOwnershipController,
  removeOwnershipController,
  getAvailableOwnershipController,
} from '@controllers/ownership.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const ownershipRoute = Router();

ownershipRoute.get('/available', getAvailableOwnershipController);
ownershipRoute.get('/list', getListOwnershipController);
ownershipRoute.get('/:id', getByIdOwnershipController);
ownershipRoute.post('/create', isAuthMiddleware, createOwnershipController);
// TODO id должен быть в body и нужно сделать красивые методы REST API
ownershipRoute.post('/:id/update', isAuthMiddleware, updateOwnershipController);
ownershipRoute.post('/:id/remove', isAuthMiddleware, removeOwnershipController);

export { ownershipRoute };
