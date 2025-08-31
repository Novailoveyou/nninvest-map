import { ILayersDocument, ILayersListParams, ILayers } from '@app-types';
import {
  LANGUAGE_MAP,
  STATUS_OBJECT,
  BASE_STATUS,
  HTTP_STATUS,
} from '@constants';
import { LayersModel } from '@models';
import { ApiError } from '@utils';
import { URL } from 'url';

const getLayerList = async (
  data: ILayersListParams,
): Promise<{
  items: ILayersDocument[];
  totalCount: number;
}> => {
  const params: Record<string, unknown> = {};

  // Статус: если пользователь не передан — показываем только ACTIVE
  if (data.status || !data.user) {
    params.status = data.user ? data.status : STATUS_OBJECT.ACTIVE;
  }

  if (data.language) {
    params[`availableLanguages.${data.language}`] = true;
  }

  // Поиск по всем локалям
  const searchOrParams: Record<string, unknown>[] = [];
  if (data.searchString) {
    Object.keys(LANGUAGE_MAP).forEach((langKey) => {
      searchOrParams.push({
        [`title.${langKey}`]: { $regex: data.searchString, $options: 'i' },
      });
    });
  }

  let query = LayersModel.find(params);
  if (searchOrParams.length) {
    query = query.or(searchOrParams);
  }

  const [layers, totalCount] = await Promise.all([
    query
      .limit(data.pageSize)
      .skip(data.pageSize * data.pageNo)
      .lean(),
    LayersModel.countDocuments(params),
  ]);

  return {
    items: layers as ILayersDocument[],
    totalCount,
  };
};

const createLayer = async (
  input: Omit<ILayers, 'status' | 'type'>,
): Promise<ILayersDocument> => {
  const newLayer = new LayersModel({
    ...input,
    status: BASE_STATUS.ACTIVE,
  });

  /** TODO?
  - автоочистку layers (например, Array.isArray(layers) ? layers : []);
  - валидацию на правильные ключи в availableLanguages;
  - фильтрацию title по локалям;
  - сохранение типа слоя (type), если он появится в будущем.
   */

  await newLayer.save();
  return newLayer;
};

const getByIdLayer = async (id: string): Promise<ILayersDocument> => {
  const layer = await LayersModel.findById(id).lean();

  if (!layer) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Слой не найден');
  }

  return layer;
};

const updateLayer = async (
  id: string,
  data: Partial<ILayers>,
): Promise<ILayersDocument> => {
  const layer = await LayersModel.findById(id);

  if (!layer) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Слой не найден');
  }

  Object.assign(layer, data);

  await layer.save();
  return layer;
};

const removeLayer = async (id: string): Promise<string> => {
  const layer = await LayersModel.findById(id);

  if (!layer) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Слой не найден');
  }

  /** может стоит мягкое удаление делать? layer.status = BASE_STATUS.DELETE;
   await layer.save();
    */

  try {
    await layer.deleteOne(); // или .remove()??

    return layer._id;
  } catch (error) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Ошибка при удалении слоя',
    );
  }
};

// TODO требуется доработка!!!
const getInfoLayer = async (url: string, version: string): Promise<string> => {
  const errorText = '404: Страница не найдена';

  try {
    const targetUrl = new URL(url);

    targetUrl.searchParams.set('version', version);
    targetUrl.searchParams.set('service', 'WMS');
    targetUrl.searchParams.set('request', 'GetCapabilities');
    // targetUrl.searchParams.set(
    //   'extent',
    //   '43.104004677513,55.250332461955,43.104004677513,55.250332461955',
    // );
    // targetUrl.searchParams.set('size', '1024,1024');

    // console.log(targetUrl.toString());
    const response = await fetch(targetUrl.toString(), {
      headers: {
        Accept: '*/*',
      },
    });

    if (!response.ok) {
      throw new ApiError(
        HTTP_STATUS.BAD_GATEWAY,
        `Ошибка запроса к слою: ${response.status} ${response.statusText}`,
      );
    }

    const text = await response.text();

    if (text.includes(errorText)) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Слой не найден');
    }

    return text;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      `Не удалось получить информацию о слое: ${(error as Error).message}`,
    );
  }
};

export {
  getLayerList,
  getByIdLayer,
  createLayer,
  updateLayer,
  removeLayer,
  getInfoLayer,
};
