import { SharedMapModel, ObjectEntityModel } from '@models';
import { HTTP_STATUS } from '@constants';
import { ApiError } from '@utils';
import { ISharedMapDocument, IObjectEntity, ISharedMap } from '@app-types';

const getByIdSharedMap = async (id: string): Promise<ISharedMapDocument> => {
  const map = await SharedMapModel.findById<ISharedMapDocument>(id).lean();

  if (!map) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Общий объект с id ${id} не найден`,
    );
  }

  return map;
};

const getByIdObjectEntity = async (id: string): Promise<IObjectEntity> => {
  const entity = await ObjectEntityModel.findById(id).lean();

  if (!entity) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, `Объект с id ${id} не найден`);
  }

  return entity;
};
const createSharedMap = async (input: ISharedMap): Promise<string> => {
  // теперь existing имеет правильный тип: документ или null
  const existing: ISharedMapDocument | null = await SharedMapModel.findOne({
    zoom: input.zoom,
    lat: input.lat,
    lng: input.lng,
    categories: input.categories,
    region: input.region,
    selectBaseLayer: input.selectBaseLayer,
    selectLayer: input.selectLayer,
  }).lean();

  if (!existing) {
    const sharedMap = new SharedMapModel(input);
    const saved = await sharedMap.save();
    return saved._id.toString();
  }

  return existing._id.toString();
};

export { getByIdSharedMap, createSharedMap, getByIdObjectEntity };
