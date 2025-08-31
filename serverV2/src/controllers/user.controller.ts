import { Request, Response } from 'express';
import {
  ICreateUser,
  ICreateUserProperties,
  IUserDocument,
  IUpdateUser,
} from '@app-types';
import { USER_ROLE, HTTP_STATUS, BASE_STATUS } from '@constants';
import {
  createUser,
  updateUserPassword,
  getUsers,
  getUserById,
  updateUser,
  softDeleteUser,
  setUserStatus,
} from '@services/user.services';
import { ApiError } from '@utils';

const createUserController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const {
    username,
    password,
    firstName,
    secondName,
    middleName,
    email,
    phone,
    isInvestAuthorized,
    municipalArea,
  } = req.body;

  const userProperties: ICreateUserProperties = {
    roleGroup: null,
    firstName,
    secondName,
    middleName,
    email,
    phone,
    isInvestAuthorized,
    municipalArea,
  };

  const newUserData: ICreateUser = {
    username,
    password,
    role: USER_ROLE.OPERATOR,
    props: userProperties,
  };

  const newUser: IUserDocument = await createUser(newUserData);
  if (!newUser) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Не удалось создать пользователя',
    );
  }

  res.status(HTTP_STATUS.OK).send({
    code: HTTP_STATUS.OK,
    message: `Юзера ${newUser.username} успешно создан id: ${newUser.id}`,
    data: newUser,
  });
};

const getUsersListController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const {
    pageSize: pageSizeQuery,
    pageNo: pageNoQuery,
    searchString,
    sortDirection,
    showRemove,
  } = req.query;

  const pageSize: number | null = pageSizeQuery
    ? parseInt(pageSizeQuery as string, 10)
    : null;
  const pageNo: number | null = pageNoQuery
    ? parseInt(pageNoQuery as string, 10)
    : null;

  const showRemoveBool: boolean = showRemove === 'true';

  const searchStr: string =
    typeof searchString === 'string' ? searchString : '';
  const sortDir: string =
    typeof sortDirection === 'string' ? sortDirection : '';

  const usersList = await getUsers(
    pageSize,
    pageNo,
    searchStr,
    sortDir,
    showRemoveBool,
  );

  if (!usersList) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Не удалось получить список пользователей',
    );
  }

  res.status(HTTP_STATUS.OK).send({ data: usersList });
};

const updatePasswordController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { password } = req.body;

  if (!password) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поле "password" является обязательным',
    );
  }

  if (!id) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'ID пользователя не передан или передан некорректно',
    );
  }

  const updatedUser: IUserDocument = await updateUserPassword(id, password);

  res.status(HTTP_STATUS.OK).send({
    message: `Пароль пользователя с id: ${updatedUser.id} успешно обновлён`,
    data: updatedUser,
  });
};

const getUserByIdController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const user = await getUserById(id);
  if (!user)
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      'Не удалось получить пользователя',
    );
  res.status(HTTP_STATUS.OK).send({ data: user });
};

const updateUserController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'ID пользователя не передан или передан некорректно',
    );
  }

  const {
    roleGroup,
    firstName,
    secondName,
    middleName,
    email,
    phone,
    isInvestAuthorized,
    municipalArea,
  } = req.body;

  const updateData: IUpdateUser = {
    roleGroup: roleGroup ?? [],
    firstName,
    secondName,
    middleName,
    email,
    phone,
    isInvestAuthorized,
    municipalArea,
  };

  const user: IUserDocument = await updateUser(id, updateData);

  res.status(HTTP_STATUS.OK).send({
    message: `Пользователь с id: ${user.id} успешно обновлён`,
    data: user,
  });
};

const removeUserController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'ID пользователя не передан или передан некорректно',
    );
  }

  await softDeleteUser(id);

  res.status(HTTP_STATUS.OK).send({
    message: `Оператор с id: ${id} успешно удалён (soft delete)`,
  });
};

const activateUserController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'ID пользователя не передан или передан некорректно',
    );
  }

  const user: IUserDocument = await setUserStatus(id, BASE_STATUS.ACTIVE);

  res.status(HTTP_STATUS.OK).send({
    message: `Оператор с id: ${user.id} активирован`,
    data: user,
  });
};

const deactivateUserController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'ID пользователя не передан или передан некорректно',
    );
  }

  const user: IUserDocument = await setUserStatus(id, BASE_STATUS.DELETE);

  res.status(HTTP_STATUS.OK).send({
    message: `Оператор с id: ${user.id} деактивирован`,
    data: user,
  });
};

export {
  createUserController,
  updatePasswordController,
  getUsersListController,
  getUserByIdController,
  updateUserController,
  removeUserController,
  activateUserController,
  deactivateUserController,
};
