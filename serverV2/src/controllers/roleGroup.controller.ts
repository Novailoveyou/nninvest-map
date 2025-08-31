import { Request, Response } from 'express';
import { HTTP_STATUS } from '@constants';
import {
  getRoleGroupList,
  getByIdRoleGroup,
  createRoleGroup,
  updateRoleGroup,
  removeRoleGroup,
} from '@services/roleGroup.service';
import { ApiError } from '@utils';

/**
 * Получить список ролевых групп
 * Обязательные параметры:
 *  pageSize - Integer
 *  pageNo - Integer
 */
const getListRoleGroupController = async (req: Request, res: Response) => {
  const {
    pageSize: pageSizeQuery,
    pageNo: pageNoQuery,
    searchString,
  } = req.query;

  const searchStr: string =
    typeof searchString === 'string' ? searchString : '';

  const pageSize: number | null = pageSizeQuery
    ? parseInt(pageSizeQuery as string, 10)
    : null;
  const pageNo: number | null = pageNoQuery
    ? parseInt(pageNoQuery as string, 10)
    : null;

  if ((!pageSize && pageSize !== 0) || !pageNo) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Неверные параметр pageSize или pageNo',
    );
  }

  const { items, totalCount } = await getRoleGroupList(
    pageSize,
    pageNo,
    searchStr,
  );

  if (!items.length) {
    throw new ApiError(
      HTTP_STATUS.NOT_IMPLEMENTED,
      'RoleGroups с указанными параметрами не найдены (возможно неверно переданы параметры пагинации)',
    );
  }

  res.status(HTTP_STATUS.OK).send({ data: { items, totalCount } });
};

/**
 * Получить одну ролевую группу
 */
const getByIdRoleGroupController = async (req: Request, res: Response) => {
  const { id } = req.params;

  const item = await getByIdRoleGroup(id);

  if (!item) {
    throw new ApiError(
      HTTP_STATUS.NO_CONTENT,
      'RoleGroup с указанным id не найден',
    );
  }
  res.status(HTTP_STATUS.OK).send({ data: item });
};

/**
 * Создать ролевую группу
 * Обязательные параметры:
 *  title - String
 *  categoryIds - Array<String>
 */
const createRoleGroupController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { categoryIds, title } = req.body;

  if (!title || !Array.isArray(categoryIds) || categoryIds.length === 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Параметры title и categoryIds обязательны и не могут быть пустыми',
    );
  }

  const roleGroup = await createRoleGroup(categoryIds, title);

  res.status(HTTP_STATUS.CREATED).send({
    message: `RoleGroup с id: ${roleGroup._id} успешно создана.`,
    data: roleGroup,
  });
};

/**
 * Редактировать ролевую группу
 * Обязательные параметры:
 *  title - String
 *  categoryIds - Array<String>
 */
const updateRoleGroupController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title, categoryIds } = req.body;

  if (!title && !categoryIds) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Неверные параметры title и categoryIds',
    );
  }

  const updated = await updateRoleGroup(id, title, categoryIds);

  res.status(HTTP_STATUS.OK).send({
    message: `RoleGroup с id ${updated._id} успешно обновлена`,
    data: updated,
  });
};

/**
 * Удалить ролевую группу
 */
const removeRoleGroupController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Не передан ID ролевой группы');
  }

  await removeRoleGroup(id);

  res.status(HTTP_STATUS.OK).send({
    message: `Ролевая группа с id ${id} успешно удалена`,
  });
};

export {
  getListRoleGroupController,
  getByIdRoleGroupController,
  createRoleGroupController,
  updateRoleGroupController,
  removeRoleGroupController,
};
