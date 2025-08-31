import { LandTenureModel } from '@models';
import { ILandTenureDocument, ILanguageEntity } from '@app-types';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const getAvailableLandTenures = async (): Promise<ILandTenureDocument[]> => {
  const list = await LandTenureModel.find({}).lean();

  if (!list.length) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Не удалось найти объекты');
  }

  return list;
};

const getLandTenureList = async (
  filter: string,
): Promise<{ items: ILandTenureDocument[]; totalCount: number }> => {
  const query: Record<string, unknown> = {};

  if (filter) {
    query.title = { $regex: filter, $options: 'i' };
  }

  const [items, totalCount] = await Promise.all([
    LandTenureModel.find(query).lean(),
    LandTenureModel.countDocuments(query),
  ]);

  return { items, totalCount };
};

const createLandTenure = async (
  title: ILanguageEntity,
): Promise<ILandTenureDocument> => {
  const newLandTenure = new LandTenureModel({ title });

  try {
    const saved = await newLandTenure.save();
    return saved;
  } catch (err) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Не удалось создать форму собственности',
    );
  }
};

const updateLandTenure = async (
  id: string,
  title: ILanguageEntity,
): Promise<ILandTenureDocument> => {
  const landTenure = await LandTenureModel.findById(id);

  if (!landTenure) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      'Вид права владения землей не найден',
    );
  }

  landTenure.title = title;

  try {
    const saved = await landTenure.save();
    return saved.toJSON();
  } catch (err) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Ошибка при сохранении формы собственности',
    );
  }
};

const getLandTenureById = async (id: string): Promise<ILandTenureDocument> => {
  const item = await LandTenureModel.findById(id).lean();

  if (!item) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Форма собственности не найдена');
  }

  return item;
};

const removeLandTenure = async (id: string): Promise<void> => {
  const found = await LandTenureModel.findById(id);

  if (!found) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Форма собственности не найдена');
  }

  await LandTenureModel.findByIdAndDelete(id);
};

export {
  getAvailableLandTenures,
  getLandTenureList,
  createLandTenure,
  updateLandTenure,
  getLandTenureById,
  removeLandTenure,
};
