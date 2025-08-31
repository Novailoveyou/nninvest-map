import { CategoryModel, ObjectEntityModel } from '@models';
import { ApiError, buildNewQuery } from '@utils';
import { HTTP_STATUS } from '@constants';
import { PipelineStage } from 'mongoose';
import {
  ICategory,
  ICategoryDocument,
  IGetCategoriesByGroupOptions,
  IGetFilteredObjectsOptions,
  TCategoryFilters,
} from '@app-types';

interface MatchQuery {
  parentId: null;
  status?: string;
}

const getAllCategories = async () => {
  return CategoryModel.find({ parentId: { $ne: null } });
};

const getCategoryGroups = async (
  pageSize: number,
  pageNo: number,
  language: string,
  showRemoved: boolean,
) => {
  const match: MatchQuery = { parentId: null };
  if (showRemoved) {
    match.status = 'DELETE';
  }

  const pipeline: PipelineStage[] = [
    { $match: match },
    { $sort: { [`name.${language}`]: 1 } },
    {
      $lookup: {
        from: 'categories',
        localField: '_id',
        foreignField: 'parentId',
        as: 'child',
      },
    },
    {
      $facet: {
        items: [{ $skip: pageNo * pageSize }, { $limit: pageSize }],
        totalCount: [{ $count: 'count' }],
      },
    },
    {
      $unwind: {
        path: '$totalCount',
        preserveNullAndEmptyArrays: true,
      },
    },
  ];

  const result = await CategoryModel.aggregate(pipeline);

  const data = result?.[0] ?? {};

  return {
    items: data.items || [],
    totalCount: data.totalCount?.count || 0,
  };
};

const getCategoriesByGroup = async ({
  pageSize,
  pageNo,
  language,
  groupId,
  showRemoved,
}: IGetCategoriesByGroupOptions) => {
  const query: Partial<{
    parentId: string | { $ne: null };
    status: string;
  }> = { parentId: { $ne: null } };

  if (groupId) query.parentId = groupId;
  if (showRemoved) query.status = 'DELETE';

  const [items, totalCount] = await Promise.all([
    CategoryModel.find(query)
      .sort({ parentId: 1, [`name.${language}`]: 1 })
      .skip(pageNo * pageSize)
      .limit(pageSize)
      .lean(),
    CategoryModel.countDocuments(query),
  ]);

  return { items, totalCount };
};

const getCategoryChildIds = async (parentId: string) => {
  const children = await CategoryModel.find({ parentId }).lean();
  return children.map((c) => c._id);
};

const getCategoryById = async (id: string) => {
  const found = await CategoryModel.findById(id).lean();
  if (!found) throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');
  return found;
};

const createCategory = async (data: ICategory) => {
  if (!data.name?.RUSSIAN || !data.type) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Необходимы name и type');
  }

  const category = new CategoryModel({ ...data, status: 'ACTIVE' });
  const saved = await category.save();
  return saved;
};

const updateCategory = async (id: string, data: ICategory) => {
  const category: ICategoryDocument | null =
    await CategoryModel.findById<ICategoryDocument>(id);

  if (!category)
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');

  Object.assign(category, data);
  await category.save();
  return category;
};

const removeCategory = async (id: string) => {
  const category = await CategoryModel.findById(id);
  if (!category)
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Категория не найдена');

  const [children, objects] = await Promise.all([
    CategoryModel.find({ parentId: category._id }),
    ObjectEntityModel.find({ category: category._id }),
  ]);

  if (!category.parentId && children.length > 0) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'У категории есть дочерние элементы',
    );
  }

  if (category.parentId && objects.length > 0) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'В категории есть объекты');
  }

  await CategoryModel.findByIdAndDelete(id);
};

const getFilteredObjects = async (
  filters: IGetFilteredObjectsOptions,
): Promise<{ items: unknown[]; totalCount: number }> => {
  const {
    params = {}, // используем имя переменной, не имя типа
    municipalArea,
    landCategory,
    isInvestSupport,
    excludeTypes,
    layer,
    category,
  } = filters;

  const categories: ICategoryDocument[] = await CategoryModel.find({
    status: 'ACTIVE',
  });

  const categoriesMap = Object.fromEntries(categories.map((c) => [c._id, c]));

  let filteredCategories = categories.filter(
    (c) => !c.parentId || categoriesMap[c.parentId],
  );

  // console.log(categories);
  // console.log(categoriesMap);
  // console.log(filteredCategories);

  if (category) {
    filteredCategories = filteredCategories.filter(
      (c) => c._id === category || c.parentId === category,
    );
  }

  if (!filteredCategories.length) return { items: [], totalCount: 0 };

  const baseQuery: Record<string, unknown> = {
    status: 'ACTIVE',
    category: { $in: filteredCategories.map((c) => c._id) },
    coords: { $exists: true, $ne: [] },
  };

  if (municipalArea) baseQuery.municipalArea = municipalArea;
  if (!isInvestSupport) baseQuery.isInvestSupport = { $ne: true };
  if (excludeTypes?.length) baseQuery.type = { $nin: excludeTypes };
  if (layer?.length === 0) baseQuery.layer = { $in: [null, undefined, ''] };
  else if (layer) baseQuery.layer = { $in: layer };

  const objects = await ObjectEntityModel.aggregate([
    { $match: baseQuery },
    { $match: buildNewQuery(landCategory ?? null, params as TCategoryFilters) },
    {
      $group: {
        _id: '$coords',
        id: { $first: '$_id' },
        category: { $first: '$category' },
        type: { $first: '$type' },
        title: { $first: '$title' },
        weight: { $first: '$weight' },
        visualType: { $first: '$visualType' },
        coords: { $first: '$coords' },
        color: { $first: '$color' },
        municipalArea: { $first: '$municipalArea' },
      },
    },
  ]);

  const items = objects.map((obj) => ({
    ...obj,
    category: categoriesMap[obj.category] || obj.category,
  }));

  return { items, totalCount: items.length };
};

export {
  getAllCategories,
  getCategoryGroups,
  getCategoriesByGroup,
  getCategoryChildIds,
  getCategoryById,
  createCategory,
  updateCategory,
  removeCategory,
  getFilteredObjects,
};
