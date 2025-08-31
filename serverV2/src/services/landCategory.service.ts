import { LandCategoryModel } from '@models';
import { ILandCategoryDocument, ILanguageEntity } from '@app-types';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const getAvailableLandCategories = async (): Promise<
  ILandCategoryDocument[]
> => {
  return LandCategoryModel.find({}).lean();
};

const getLandCategoryList = async (
  filter: string,
): Promise<{ items: ILandCategoryDocument[]; totalCount: number }> => {
  const query: Record<string, unknown> = {};
  if (filter) {
    query.title = { $regex: filter, $options: 'i' };
  }

  const [items, totalCount] = await Promise.all([
    LandCategoryModel.find(query).lean(),
    LandCategoryModel.countDocuments(query),
  ]);

  return { items, totalCount };
};

const createLandCategory = async (
  title: ILanguageEntity,
): Promise<ILandCategoryDocument> => {
  const category = new LandCategoryModel({ title });
  const saved = await category.save();
  return saved.toJSON();
};

const updateLandCategory = async (
  id: string,
  title: ILanguageEntity,
): Promise<ILandCategoryDocument> => {
  const category = await LandCategoryModel.findById(id);
  if (!category) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Земельная категория не найдена');
  }
  category.title = title;
  const saved = await category.save();
  return saved.toJSON();
};

const getLandCategoryById = async (
  id: string,
): Promise<ILandCategoryDocument> => {
  const found = await LandCategoryModel.findById(id).lean();
  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Земельная категория не найдена');
  }
  return found;
};

const removeLandCategory = async (id: string): Promise<void> => {
  const found = await LandCategoryModel.findById(id);
  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Земельная категория не найдена');
  }
  await LandCategoryModel.findByIdAndDelete(id);
};

export {
  getAvailableLandCategories,
  getLandCategoryList,
  createLandCategory,
  updateLandCategory,
  getLandCategoryById,
  removeLandCategory,
};
