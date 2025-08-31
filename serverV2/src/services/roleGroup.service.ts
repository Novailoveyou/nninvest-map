import { IRoleGroupDocument } from '@app-types';
import { RoleGroupModel, CategoryModel, UserModel } from '@models';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';
import { FilterQuery } from 'mongoose';

const getRoleGroupList = async (
  pageSize: number,
  pageNo: number, // ожидается 1-based, т.е. 1,2,3...
  searchString: string,
): Promise<{
  items: IRoleGroupDocument[];
  totalCount: number;
}> => {
  const filter: FilterQuery<IRoleGroupDocument> = {};

  if (searchString.trim()) {
    filter.title = { $regex: searchString, $options: 'i' };
  }

  // считаем общее число сразу
  const totalCount = await RoleGroupModel.countDocuments(filter);

  // строим запрос
  let query = RoleGroupModel.find(filter).sort({ title: 1 });

  // только если pageSize > 0 — применяем skip/limit
  if (pageSize > 0) {
    const offset = pageSize * (pageNo - 1);
    query = query.skip(offset).limit(pageSize);
  }

  const items: IRoleGroupDocument[] = await query;

  // items.forEach((el) => {
  //   if (el.categoryIds)
  // })

  return { items, totalCount };
};

const getByIdRoleGroup = async (id: string) => {
  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Неверный id пользователя');
  }

  const params = {
    _id: id,
  };

  const item = await RoleGroupModel.find<IRoleGroupDocument>(params).exec();

  if (!item) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Пользователь не найден');
  }

  return item;
};

const createRoleGroup = async (
  categoryIds: string[],
  title: string,
): Promise<IRoleGroupDocument> => {
  const categories = await CategoryModel.find({
    _id: { $in: categoryIds },
  })
    .select('_id')
    .lean();

  if (!categories || categories.length === 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Ни одна из переданных категорий не найдена',
    );
  }

  const validCategoryIds = categories.map((cat) => cat._id);

  const roleGroup = new RoleGroupModel({
    title,
    categoryIds: validCategoryIds,
  });

  await roleGroup.save();

  return roleGroup;
};

const updateRoleGroup = async (
  id: string,
  title: string,
  categoryIds: string[],
): Promise<IRoleGroupDocument> => {
  const roleGroup: IRoleGroupDocument = await RoleGroupModel.findById(
    id,
  ).orFail(
    new ApiError(HTTP_STATUS.NOT_FOUND, `Ролевая группа с id ${id} не найдена`),
  );

  if (title) roleGroup.title = title;

  if (categoryIds) {
    const categories = await CategoryModel.find({
      _id: { $in: categoryIds },
    })
      .select('_id')
      .lean();

    if (!categories || categories.length === 0) {
      throw new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        'Ни одна из переданных категорий не найдена',
      );
    }
    roleGroup.categoryIds = categories.map((cat) => cat._id);
  }

  await roleGroup.save();

  return roleGroup;
};

const removeRoleGroup = async (id: string): Promise<void> => {
  const roleGroup = await RoleGroupModel.findById(id);

  if (!roleGroup) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Ролевая группа с id ${id} не найдена`,
    );
  }

  const users = await UserModel.find({
    roleGroup: roleGroup._id.toString(),
  }).lean();

  if (users.length > 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Невозможно удалить ролевую группу, в которую входит хотя бы один пользователь',
    );
  }

  await roleGroup.deleteOne();
};

export {
  getRoleGroupList,
  getByIdRoleGroup,
  createRoleGroup,
  updateRoleGroup,
  removeRoleGroup,
};
