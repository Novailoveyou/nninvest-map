import { ILanguageEntity, IObjectLayerDocument } from '@app-types';
import { ObjectLayerModel } from '@models';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const getAvailableObjectLayers = async (): Promise<IObjectLayerDocument[]> => {
  const layers = await ObjectLayerModel.find({}).lean();
  if (!layers.length) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Формы собственности не обнаружены!',
    );
  }
  return layers;
};

const getObjectLayerList = async (
  filter: string,
): Promise<{
  items: Partial<IObjectLayerDocument>[];
  totalCount: number;
}> => {
  const params: Record<string, unknown> = {};

  if (filter) {
    params.title = { $regex: filter, $options: 'i' };
  }

  const [items, totalCount] = await Promise.all([
    ObjectLayerModel.find(params).sort({ title: 1 }).lean(),
    ObjectLayerModel.countDocuments(params),
  ]);

  return { items, totalCount };
};

const getByIdObjectLayer = async (
  id: string,
): Promise<IObjectLayerDocument> => {
  const objectLayer = await ObjectLayerModel.findById(id).lean();

  if (!objectLayer) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Слой объекта с id ${id} не найден`,
    );
  }

  return objectLayer;
};

const createObjectLayer = async (
  title: ILanguageEntity,
): Promise<IObjectLayerDocument> => {
  const newLayer = new ObjectLayerModel({ title });

  await newLayer.save();
  return newLayer;
};

const updateObjectLayer = async (
  id: string,
  title: ILanguageEntity,
): Promise<IObjectLayerDocument> => {
  const objectLayer = await ObjectLayerModel.findById(id);

  if (!objectLayer) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Слой объекта с id ${id} не найден`,
    );
  }

  objectLayer.title = title;

  await objectLayer.save();
  return objectLayer;
};

const removeObjectLayer = async (id: string): Promise<void> => {
  const exists = await ObjectLayerModel.findById(id);

  if (!exists) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Слой объекта с id ${id} не найдена`,
    );
  }

  await ObjectLayerModel.findByIdAndDelete(id);
};

export {
  getAvailableObjectLayers,
  getObjectLayerList,
  getByIdObjectLayer,
  createObjectLayer,
  updateObjectLayer,
  removeObjectLayer,
};
