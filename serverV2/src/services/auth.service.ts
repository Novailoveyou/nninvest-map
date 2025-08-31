import crypto from 'crypto';
import { AccessTokenModel, RefreshTokenModel, UserModel } from '@models';
import { IUserDocument } from '@app-types';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const AUTH_ERROR = 'Неверный логин или пароль';
const NOT_FOUND_ERROR = 'Пользователь не найден';

const generateTokens = (): { accessToken: string; refreshToken: string } => {
  const { TOKEN_LENGTH = 32 } = process.env;
  return {
    accessToken: crypto.randomBytes(Number(TOKEN_LENGTH)).toString('base64'),
    refreshToken: crypto.randomBytes(Number(TOKEN_LENGTH)).toString('base64'),
  };
};
const login = async (
  username: string,
  password: string | null,
): Promise<{ access_token: string; refresh_token: string }> => {
  if (!password || !username) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, AUTH_ERROR);
  }

  // Поиск пользователя по логину
  const user: IUserDocument | null = await UserModel.findOne({
    username,
  }).exec();

  if (!user || !user.salt) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, NOT_FOUND_ERROR);
  }

  // Вычисление хеша для сверки
  const computedHash = crypto
    .createHmac('sha1', user.salt)
    .update(password)
    .digest('hex');

  if (computedHash !== user.hashedPassword) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, AUTH_ERROR);
  }

  await RefreshTokenModel.deleteMany({ userId: user._id }).exec();
  await AccessTokenModel.deleteMany({ userId: user._id }).exec();

  // Генерация новых токенов
  const { accessToken, refreshToken } = generateTokens();

  // Создаем документы токенов
  const newAccessTokenDoc = new AccessTokenModel({
    token: accessToken,
    userId: user._id,
  });
  const newRefreshTokenDoc = new RefreshTokenModel({
    token: refreshToken,
    userId: user._id,
  });

  // Сохраняем токены
  await newRefreshTokenDoc.save();
  await newAccessTokenDoc.save();

  return {
    access_token: accessToken,
    refresh_token: refreshToken,
  };
};

const refresh = async (
  token: string | null,
): Promise<{ access_token: string; refresh_token: string }> => {
  if (!token) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Refresh token is required');
  }

  // Найти документ refresh-токена по переданному токену
  const tokenDoc = await RefreshTokenModel.findOne({
    token,
  }).exec();
  if (!tokenDoc) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token');
  }

  // Найти пользователя по userId, привязанному к refresh-токену
  const user = await UserModel.findById(tokenDoc.userId).exec();
  if (!user) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'User not found');
  }

  // Удаляем старые токены для данного пользователя
  await RefreshTokenModel.deleteMany({ userId: user._id }).exec();
  await AccessTokenModel.deleteMany({ userId: user._id }).exec();

  const { accessToken, refreshToken } = generateTokens();

  // Создаем и сохраняем новые документы токенов
  const newAccessToken = new AccessTokenModel({
    token: accessToken,
    userId: user._id,
  });
  const newRefreshToken = new RefreshTokenModel({
    token: refreshToken,
    userId: user._id,
  });

  await newRefreshToken.save();
  await newAccessToken.save();

  return {
    access_token: accessToken,
    refresh_token: refreshToken,
  };
};

export { login, refresh };
