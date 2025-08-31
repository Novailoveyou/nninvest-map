import { Request, Response } from 'express';
import { HTTP_STATUS, STATUS_OBJECT, USER_ROLE } from '@constants';
import { ApiError } from '@utils';
import {
  getLandTenture,
  getTypeAreas,
  getOwnershipTypes,
  getIndustry,
  getDistance,
  getAreas,
  getInvestment,
  getSumInvestment,
  getLandCategory,
  getList,
  getObjectById,
  getAllObjects,
} from '@services/object.services';
import { IListParams, IUserData, IUserDocument } from '@app-types';
import { threadId } from 'node:worker_threads';
import path from 'path';
import { ObjectEntityModel } from '@models';

const getLandTentureController = async (_req: Request, res: Response) => {
  const items = await getLandTenture();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getTypeAreasController = async (_req: Request, res: Response) => {
  const items = await getTypeAreas();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getOwnershipTypesController = async (_req: Request, res: Response) => {
  const items = await getOwnershipTypes();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getIndustryController = async (_req: Request, res: Response) => {
  const items = await getIndustry();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

const getDistancesController = async (_req: Request, res: Response) => {
  const range = await getDistance();
  res.status(HTTP_STATUS.OK).send({ data: range });
};

const getAreasController = async (_req: Request, res: Response) => {
  const range = await getAreas();
  res.status(HTTP_STATUS.OK).send({ data: range });
};

const getInvestmentController = async (_req: Request, res: Response) => {
  const range = await getInvestment();
  res.status(HTTP_STATUS.OK).send({ data: range });
};

const getSumInvestmentController = async (_req: Request, res: Response) => {
  const range = await getSumInvestment();
  res.status(HTTP_STATUS.OK).send({ data: range });
};

const getLandCategoriesController = async (_req: Request, res: Response) => {
  const items = await getLandCategory();
  res.status(HTTP_STATUS.OK).send({ data: items });
};

// TODO переписать
function parseBooleanParam(value: any, defaultValue = false): boolean {
  if (value === undefined || value === null) return defaultValue;
  return value === 'true' || value === true;
}

function parseNumberParam(value: any): number | undefined {
  const num = Number(value);
  // eslint-disable-next-line no-restricted-globals
  return !isNaN(num) ? num : undefined;
}

function parseStringParam(value: any): string | undefined {
  return value != null ? String(value) : undefined;
}

function parseStringArrayParam(value: any): string[] | undefined {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string' && value.trim() !== '') {
    return value.split(',').map((s) => s.trim());
  }
  return undefined;
}
const parseListParams = (req: Request): IListParams => {
  const { query: q, body: b } = req;
  const showAll = parseBooleanParam(q.showAll, false);

  if (!showAll) {
    const missing = [];
    if (q.pageSize == null) missing.push('pageSize');
    if (q.pageNo == null) missing.push('pageNo');
    if (!q.language) missing.push('language');
    if (missing.length) {
      throw new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        `Missing required query parameters: ${missing.join(', ')}`,
      );
    }
  }

  return {
    distinct: parseBooleanParam(q.distinct),
    filterBlankCoords: parseBooleanParam(q.filterBlankCoords),
    pageSize: parseNumberParam(q.pageSize),
    pageNo: parseNumberParam(q.pageNo),
    showAll,
    status: parseStringParam(q.status) ?? STATUS_OBJECT.ACTIVE,
    type: parseStringParam(q.type),
    excludeTypes: parseStringArrayParam(q.excludeTypes),
    language: String(q.language),
    searchString: parseStringParam(q.searchString),
    cadastralNumber: parseStringParam(q.cadastralNumber),
    onlyMy: parseBooleanParam(q.onlyMy),
    area: parseNumberParam(q.area),
    minArea: parseNumberParam(q.minArea),
    maxArea: parseNumberParam(q.maxArea),
    distanceToNNMin: parseNumberParam(q.distanceToNNMin),
    distanceToNNMax: parseNumberParam(q.distanceToNNMax),
    landCategory: parseStringParam(q.landCategory),
    municipalArea: parseStringArrayParam(q.municipalArea),
    typeOfOwnership: parseStringParam(q.typeOfOwnership),
    landTenure: parseStringArrayParam(q.landTenure),
    heatSupply: parseBooleanParam(q.heatSupply),
    gasSupply: parseBooleanParam(q.gasSupply),
    powerSupply: parseBooleanParam(q.powerSupply),
    waterSupply: parseBooleanParam(q.waterSupply),
    waterDisposal: parseBooleanParam(q.waterDisposal),
    expandability: parseBooleanParam(q.expandability),
    freeAreas: parseStringParam(q.freeAreas),
    realEstateOnSite: parseStringParam(q.realEstateOnSite),
    residentsCount: parseStringParam(q.residentsCount),
    privileges: parseStringParam(q.privileges),
    transportInfrastructureAvailability: parseStringParam(
      q.transportInfrastructureAvailability,
    ),
    provisionTerms: parseStringParam(q.provisionTerms),
    specialPurpose: parseStringParam(q.specialPurpose),
    isInvestSupport: parseBooleanParam(q.isInvestSupport),
    layer: q.layer === 'clear' ? [] : parseStringArrayParam(q.layer),
    categories: parseStringArrayParam(q.categories),
    // Body parameters
    externalCode: b.externalCode,
    nearestCity: b.nearestCity,
    documents: b.documents,
    validityYears: b.validityYears,
    totalArea: b.totalArea,
    possibilityPurchasingObject: b.possibilityPurchasingObject,
    industries: b.industries,
    services: b.services,
    additionalServices: b.additionalServices,
    administrator: b.administrator,
    addressAdministrator: b.addressAdministrator,
    contactAdministrator: b.contactAdministrator,
    time: b.time,
    availabilityFreeCustomZoneRegime: b.availabilityFreeCustomZoneRegime,
    residentCondition: b.residentCondition,
    minInvestCost: b.minInvestCost,
    applicationForm: b.applicationForm,
    geoType: b.geoType,
  };
};
const getListController = async (req: Request, res: Response) => {
  const params = parseListParams(req);

  const { user } = req;
  if (!user) {
    res
      .status(HTTP_STATUS.UNAUTHORIZED)
      .json({ error: 'Authentication required' });
  }

  // const { items, totalCount } = await getList(params, user?.id, user?.role);

  res.status(HTTP_STATUS.OK).send({ data: {} });
};

const getByIdController = async (req: Request, res: Response) => {
  const objectId = req.params.id as string;

  if (!objectId) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      'Не удалось получить параметр id',
    );
  }

  const objectItem = await getObjectById(objectId);

  res.status(HTTP_STATUS.OK).send({ item: objectItem });
};

const getPhotoByIdController = (req: Request, res: Response) => {
  const { photoId } = req.params;

  // Валидация расширения файла (для безопасности)
  const allowedExtensions = ['.png', '.gif', '.jpg', '.jpeg'];
  const hasExtension = allowedExtensions.some((ext) => photoId.endsWith(ext));
  const filename = hasExtension ? photoId : `${photoId}.jpg`;

  // Полный путь к файлу
  const filePath = path.resolve(process.cwd(), 'objects', filename);

  res.status(HTTP_STATUS.OK).download(filePath, (err) => {
    if (err) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Файл не найден');
    }
  });
};

// TODO переделать тк отдаётся больше 24000
const getAllObjectsController = async (_req: Request, res: Response) => {
  const { items, totalCount } = await getAllObjects();
  res.status(HTTP_STATUS.OK).send({ data: { items, totalCount } });
};

const getObjectsByIdController = (req: Request, res: Response) => {
  // const userRole = req.user?.role;
  //
  // if (userRole !== USER_ROLE.ADMIN) {
  //   throw new ApiError(
  //     HTTP_STATUS.UNAUTHORIZED,
  //     `Вы не авторизованны или не являетесь ${USER_ROLE.ADMIN}`,
  //   );
  // }

  const { id } = req.params;

  if (!id) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Параметр id обязателен');
  }

  res.status(HTTP_STATUS.OK).send({ data: {} });
};

export {
  getLandTentureController,
  getTypeAreasController,
  getOwnershipTypesController,
  getIndustryController,
  getDistancesController,
  getAreasController,
  getInvestmentController,
  getSumInvestmentController,
  getLandCategoriesController,
  getListController,
  getByIdController,
  getPhotoByIdController,
  getAllObjectsController,
  getObjectsByIdController,
};
