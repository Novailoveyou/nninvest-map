import crypto from 'crypto';
import {
  BASE_STATUS,
  HTTP_STATUS,
  SORT_DIRECTION,
  USER_ROLE,
} from '@constants';
import { UserModel } from '@models/user.model';
import { SortOrder } from 'mongoose';
import {
  IUserDocument,
  ICreateUser,
  IListParamsInterface,
  ISort,
  IUpdateUser,
} from '@app-types';
import { ApiError } from '@utils';

/**
 * Генерация соли.
 */
const createSalt = (): string => {
  const length = 32;
  return crypto.randomBytes(length).toString('base64');
};

/**
 * Вычисление хеша пароля.
 */
const createHashedPassword = (salt: string, password: string): string =>
  crypto.createHmac('sha1', salt).update(password).digest('hex');

/**
 * Создание нового пользователя.
 */
const createUser = async (user: ICreateUser): Promise<IUserDocument> => {
  const salt: string = createSalt();
  const hashedPassword: string = createHashedPassword(salt, user.password);

  const newUser = new UserModel({
    username: user.username,
    salt,
    role: user.role,
    hashedPassword,
    roleGroup: user.props.roleGroup || [],
    firstName: user.props.firstName,
    secondName: user.props.secondName,
    middleName: user.props.middleName,
    email: user.props.email,
    phone: user.props.phone,
    status: BASE_STATUS.ACTIVE,
    isInvestAuthorized: user.props.isInvestAuthorized || false,
    municipalArea: user.props.municipalArea,
  });

  await newUser.save();
  return newUser;
};

// TODO
const updateUserPassword = async (
  id: string,
  password: string,
): Promise<IUserDocument> => {
  const user = await UserModel.findById<IUserDocument>(id);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Пользователь с id: ${id} не найден!`,
    );
  }

  const salt: string = createSalt();
  const hashedPassword: string = createHashedPassword(salt, password);
  user.salt = salt;
  user.hashedPassword = hashedPassword;

  const savedUser: IUserDocument = await user.save();

  if (!savedUser) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      `Не удалось обновить пароль пользователя id:${user.id}`,
    );
  }
  return savedUser;
};

const getUsers = async (
  pageSize: number | null,
  pageNo: number | null,
  searchString: string,
  sortDirection: string,
  showRemove: boolean,
): Promise<IUserDocument[]> => {
  if (pageNo === null || pageSize === null) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'pageSize and pageNo must be provided',
    );
  }

  const params: IListParamsInterface = {
    role: USER_ROLE.OPERATOR,
  };

  if (searchString) {
    params.secondName = new RegExp(searchString, 'i');
  }

  params.status = showRemove ? BASE_STATUS.DELETE : BASE_STATUS.ACTIVE;

  const sort: ISort = {};
  if (sortDirection === SORT_DIRECTION.SECOND_NAME) {
    sort.secondName = 1;
  } else {
    sort.created = -1;
  }

  const skipCount: number = (pageNo - 1) * pageSize;
  // Выполнение запроса
  const users = await UserModel.find<IUserDocument>(params)
    .sort(sort as { [key: string]: SortOrder | { $meta: unknown } })
    .limit(pageSize)
    .skip(skipCount)
    .exec();

  if (!users) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Не удалось получить пользователей',
    );
  }

  return users;
};

const updateUser = async (
  id: string,
  updateData: IUpdateUser,
): Promise<IUserDocument> => {
  const user = await UserModel.findById(id);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Пользователь с id: ${id} не найден!`,
    );
  }

  Object.assign(user, updateData);

  const savedUser = await user.save();
  if (!savedUser) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Не удалось сохранить новые данные пользователя',
    );
  }

  return savedUser;
};

const getUserById = async (id: string) => {
  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Неверный id пользователя');
  }

  const params: IListParamsInterface = {
    role: USER_ROLE.OPERATOR,
    _id: id,
  };

  const user = await UserModel.find<IUserDocument>(params).exec();

  if (!user) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Пользователь не найден');
  }
  return user;
};

const softDeleteUser = async (id: string): Promise<void> => {
  const user = await UserModel.findById(id);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Пользователь с id: ${id} не найден`,
    );
  }

  user.status = BASE_STATUS.DELETE;

  await user.save();
};

const setUserStatus = async (
  id: string,
  status: string,
): Promise<IUserDocument> => {
  const user = await UserModel.findById(id);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Пользователь с id: ${id} не найден`,
    );
  }

  user.status = status;

  const savedUser: IUserDocument = await user.save();

  if (!savedUser) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      `Не удалось обновить статус пользователя ${id} на статус ${status}`,
    );
  }
  return savedUser;
};

export {
  createUser,
  updateUserPassword,
  getUsers,
  getUserById,
  updateUser,
  softDeleteUser,
  setUserStatus,
};
