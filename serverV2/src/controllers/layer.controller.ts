import { NextFunction, Request, Response } from 'express';
import {
  getLayerList,
  getByIdLayer,
  createLayer,
  updateLayer,
  removeLayer,
  getInfoLayer,
} from '@services/layer.service';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';
import { ILayersListParams } from '@app-types/layers';

/**
 * Получить список слоёв
 * Обязательные параметры:
 *  pageSize - Integer
 *  pageNo - Integer
 */
const getLayerListController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { user } = req;

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      'Не удалось получить пользователя',
    );
  }

  const {
    pageSize: pageSizeQuery,
    pageNo: pageNoQuery,
    searchString,
    status,
    language,
  } = req.query;

  const pageSize = pageSizeQuery ? parseInt(pageSizeQuery as string, 10) : null;
  const pageNo = pageNoQuery ? parseInt(pageNoQuery as string, 10) : null;

  if (!pageSize || pageNo === null || pageNo === undefined) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'pageSize и pageNo обязательны',
    );
  }

  const params: ILayersListParams = {
    user,
    pageSize,
    pageNo,
    searchString: typeof searchString === 'string' ? searchString : '',
    status: typeof status === 'string' ? status : '',
    language: typeof language === 'string' ? language : '',
  };

  const { items, totalCount } = await getLayerList(params);

  res.status(HTTP_STATUS.OK).send({ data: { items, totalCount } });
};

const createLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title, availableLanguages, url, layers, format, version, srs } =
    req.body;

  if (!title || !availableLanguages || !url || !version) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поля title, availableLanguages, url и version обязательны',
    );
  }

  const result = await createLayer({
    title,
    availableLanguages,
    url,
    layers,
    format,
    version,
    srs,
  });

  // TODO добавить message
  res.status(HTTP_STATUS.CREATED).send({ data: result });
};

const getByIdLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const layer = await getByIdLayer(id);

  res.status(HTTP_STATUS.OK).send({ data: layer });
};

const updateLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const {
    title,
    availableLanguages,
    url,
    layers,
    format,
    srs,
    version,
    status,
  } = req.body;

  if (!title || !availableLanguages || !url || !version) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Поля title, availableLanguages, url и version обязательны',
    );
  }

  const updatedLayer = await updateLayer(id, {
    title,
    availableLanguages,
    url,
    layers,
    format,
    srs,
    version,
    status,
  });

  res.status(HTTP_STATUS.OK).send({ data: updatedLayer });
};

const removeLayerController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  const removesLayerId = await removeLayer(id);

  res
    .status(HTTP_STATUS.OK)
    .json({ message: `Слой c id: ${removesLayerId} успешно удалён.` });
};

const getInfoLayerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
  // eslint-disable-next-line consistent-return
) => {
  const { url, version } = req.body;

  if (!version || !url) {
    return next(
      new ApiError(HTTP_STATUS.BAD_REQUEST, 'Поля url и version обязательны'),
    );
  }

  const data = await getInfoLayer(url, version);
  res.status(HTTP_STATUS.OK).send(data);
};

export {
  getLayerListController,
  getByIdLayerController,
  createLayerController,
  updateLayerController,
  removeLayerController,
  getInfoLayerController,
};
