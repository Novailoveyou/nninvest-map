import { Response, Request, NextFunction } from 'express';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';
import { AccessTokenModel, UserModel } from '@models';

const isAuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req || !req.headers || !req.headers.authorization) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Вы не авторизованы');
  }

  const parts = req.headers.authorization.split(' ');
  if (!parts || parts.length < 2 || !parts[1]) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      'Отсутствуют или неверные заголовки авторизации',
    );
  }
  const token: string = parts[1];

  const tokenResult = await AccessTokenModel.findOne({ token }).exec();
  if (!tokenResult) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Неверный токен авторизации');
  }

  // Проверка срока действия токена (предполагается, что tokenResult.created — это Date)
  const TOKEN_LIFE = Number(process.env.TOKEN_LIFE);
  const elapsedSeconds = Math.round(
    (Date.now() - tokenResult.created.getTime()) / 1000,
  );
  if (elapsedSeconds > TOKEN_LIFE) {
    await AccessTokenModel.deleteMany({ userId: tokenResult.userId }).exec();
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      'Токен авторизации не актуален',
    );
  }

  // Поиск пользователя по tokenResult.userId
  const user = await UserModel.findById(tokenResult.userId).exec();
  if (!user) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      'Пользователь с токеном не обнаружен',
    );
  }

  req.user = user;

  next();
};

export { isAuthMiddleware };
