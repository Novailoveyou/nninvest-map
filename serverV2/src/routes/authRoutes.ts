import { Router } from 'express';
import {
  tokenController,
  userInfoController,
} from '@controllers/auth.controller';
import { isAuthMiddleware } from '@middleware/isAuth.middleware';

const authRoute = Router();

authRoute.post('/token', tokenController);
authRoute.get('/userInfo', isAuthMiddleware, userInfoController);

export { authRoute };
