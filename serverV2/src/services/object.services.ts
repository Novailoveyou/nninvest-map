import {
  IndustryModel,
  LandCategoryModel,
  LandTenureModel,
  ObjectEntityModel,
} from '@models';
import {
  ILandCategoryDocument,
  ILandTenureDocument,
  IListParams,
  IObjectEntityDocument,
} from '@app-types';
import { HTTP_STATUS, STATUS_OBJECT, USER_ROLE } from '@constants';
import { getByIdRoleGroup } from 'services/roleGroup.service';
import { ApiError } from '@utils';

const getLandTenture = async () => {
  const items: ILandTenureDocument[] = await LandTenureModel.find({});
  return items;
};

const getTypeAreas = async (): Promise<(string | null)[]> => {
  return ObjectEntityModel.distinct('typeArea');
};

const getOwnershipTypes = async () => {
  const items = await ObjectEntityModel.distinct('typeOfOwnership', {
    type: { $ne: null },
  });

  return items;
};

const getIndustry = async () => {
  const items = await IndustryModel.find({}).lean();

  return items;
};

const getDistance = async () => {
  const maxResult = await ObjectEntityModel.aggregate([
    {
      $group: {
        _id: null,
        max: { $max: '$distanceToNN' },
      },
    },
  ]);

  const max = Number.isFinite(maxResult[0]?.max)
    ? Math.ceil(maxResult[0].max)
    : 1;

  return [0, Math.ceil(max)];
};

const getAreas = async () => {
  const maxResult = await ObjectEntityModel.aggregate([
    {
      $match: { type: 'PROPERTY' },
    },
    {
      $group: {
        _id: null,
        max: { $max: '$area' },
      },
    },
  ]);

  const max = Number.isFinite(maxResult[0]?.max)
    ? Math.ceil(maxResult[0].max)
    : 1;

  return [0, Math.ceil(max)];
};

const getInvestment = async () => {
  const maxResult = await ObjectEntityModel.aggregate([
    {
      $match: { type: 'PROPERTY' },
    },
    {
      $group: {
        _id: null,
        max: { $max: '$additionalInvestment' },
      },
    },
  ]);
  const max = Number.isFinite(maxResult[0]?.max)
    ? Math.ceil(maxResult[0].max)
    : 1;

  return [0, Math.ceil(max)];
};

const getSumInvestment = async () => {
  const maxResult = await ObjectEntityModel.aggregate([
    {
      $match: { type: 'PROPERTY' },
    },
    {
      $group: {
        _id: null,
        max: { $max: '$sumInvestments' },
      },
    },
  ]);

  const max = Number.isFinite(maxResult[0]?.max)
    ? Math.ceil(maxResult[0].max)
    : 1;

  return [0, Math.ceil(max)];
};

const getLandCategory = async () => {
  const items: ILandCategoryDocument[] = await LandCategoryModel.find(
    {},
  ).lean();

  return items;
};

const getList = async (
  params: IListParams,
  userId: string,
  userRole?: string,
) => {
  const filter: any = {};

  // Status filter
  if (userId) {
    if (params.status) filter.status = params.status;
  } else {
    filter.status = STATUS_OBJECT.ACTIVE;
  }

  // Type filters
  if (params.type) {
    filter.type = params.type;
  } else if (params.excludeTypes?.length) {
    filter.type = { $nin: params.excludeTypes };
  }

  // Numeric and string filters
  if (params.area != null) filter.area = params.area;
  if (params.searchString) {
    filter[`title.${params.language}`] = new RegExp(params.searchString, 'i');
  }
  if (params.onlyMy && userId) {
    filter.remoteId = userId;
  }

  if (params.filterBlankCoords) {
    filter.coords = { $exists: true, $ne: [] };
  }

  // Role-based access
  if (userRole !== USER_ROLE.ADMIN) {
    const roleGroups = await getByIdRoleGroup(userId);

    // 2) Извлекаем из них массив разрешённых идентификаторов категорий
    const allowedCategoryIds: string[] = roleGroups.flatMap(
      (rg) => rg.categoryIds ?? [],
    );

    // 3) Фильтруем запрошенные категории по этому списку строк
    const requested: string[] = params.categories || [];

    const validCategories: string[] =
      requested.length > 0
        ? // если пользователь явно указал категории — берём только те, что есть в allowedCategoryIds
          requested.filter((catId) => allowedCategoryIds.includes(catId))
        : // иначе — возвращаем все разрешённые categories
          allowedCategoryIds;

    // 4) Вставляем в Mongo-запрос
    filter.category = { $in: validCategories };
  }

  // Aggregation pipeline
  const pipeline: any[] = [
    { $match: filter },
    { $sort: { [`title.${params.language}`]: 1 } },
  ];

  if (params.distinct) {
    pipeline.push(
      { $group: { _id: '$coords', doc: { $first: '$$ROOT' } } },
      { $replaceRoot: { newRoot: '$doc' } },
    );
  }

  // Pagination
  const facet: any = { totalCount: [{ $count: 'count' }] };
  if (!params.showAll) {
    facet.items = [
      { $skip: (params.pageNo! || 0) * (params.pageSize! || 0) },
      { $limit: params.pageSize! || 0 },
    ];
  }
  pipeline.push({ $facet: facet }, { $unwind: '$totalCount' });

  // Execute
  const [result] = await ObjectEntityModel.aggregate(pipeline).exec();
  const items = (result.items || []).map((d: any) =>
    ObjectEntityModel.hydrate(d),
  );
  const totalCount = result.totalCount?.count || 0;

  return { items, totalCount };
};

const getObjectById = async (
  objectId: string,
): Promise<IObjectEntityDocument> => {
  const object = await ObjectEntityModel.findById(objectId);

  if (!object) {
    throw new ApiError(
      HTTP_STATUS.BAD_GATEWAY,
      'Не удалось найти объект по id',
    );
  }

  return object;
};

// TODO переделать тк отдаётся больше 24000
const getAllObjects = async () => {
  const [items, totalCount] = await Promise.all([
    ObjectEntityModel.find({}),
    ObjectEntityModel.countDocuments({}),
  ]);

  return { items, totalCount };
};

/**
 * Находит сущность ObjectEntity по её id и
 * подгружает вложенные документы (category, industry, landCategory, landTenure, typeOfOwnership).
 * Возвращает единый plain-объект с этими данными.
 * Если объект не найден – бросает ApiError(404).
 */
/**
 * Возвращает объект, у которого поля category, industry, landCategory, landTenure и typeOfOwnership
 * заменены на полные документы (или null), вместо строковых ObjectId.
 */
// export const getObjEntityToId = async (
//   id: string,
// ): Promise<{
//   privileges?: ILanguageEntity | null;
//   taxesField?: ILanguageEntity | null;
//   stateObject?: IStateObjectDocument | string | null;
//   externalCode?: string | null;
//   documents?: any[] | null;
//   cadastralCost?: number | null;
//   distanceToNN?: number | null;
//   taxes?: ITableItem[];
//   type: string | null;
//   photos?: string[] | null;
//   validityYears?: string | null;
//   residentCondition?: ILanguageEntity | null;
//   powerSupply?: ILanguageEntity | null;
//   features?: ITableItem[];
//   geoType?: any;
//   applicationForm?: ILanguageEntity | null;
//   contact?: ILanguageEntity | null;
//   createDateObject?: string;
//   heating?: boolean;
//   municipalArea?: string | null;
//   area?: string | number | null;
//   gasSupply?: ILanguageEntity | null;
//   weight?: string | null;
//   restrictions?: ILanguageEntity | null;
//   waterSupply?: ILanguageEntity | null;
//   isDefault?: boolean;
//   availabilityFreeCustomZoneRegime?: boolean | null;
//   territorialZones?: ILanguageEntity | null;
//   typeOfOwnership: string | null | undefined;
//   phone?: ILanguageEntity | null;
//   dopInfo?: ILanguageEntity | null;
//   manufacturedProducts?: ILanguageEntity | null;
//   isInvestSupport?: boolean;
//   workplacesCount?: ILanguageEntity | null;
//   specialization?: ILanguageEntity | null;
//   specialPurpose?: ILanguageEntity | null;
//   heatSupply?: ILanguageEntity | null;
//   status?: string | null;
//   hazardClass?: ILanguageEntity | null;
//   additionalServices?: ILanguageEntity[] | null;
//   typeArea?: string | null;
//   landTenure: string | null | undefined;
//   separateEntry?: boolean;
//   color?: string | null;
//   cadastralNumber?: ILanguageEntity | null;
//   addressAdministrator?: ILanguageEntity | null;
//   landCategory: string | null | undefined;
//   industry: string | null | undefined;
//   photoComments?: any[] | null;
//   title?: ILanguageEntity | null;
//   waterDisposal?: ILanguageEntity | null;
//   layer?: string | null;
//   provisionTerms?: ILanguageEntity | null;
//   administrator?: ILanguageEntity | null;
//   possibilityPurchasingObject?: boolean | null;
//   gas?: boolean;
//   residentsCount?: ILanguageEntity | null;
//   transportInfrastructureAvailability?: ILanguageEntity | null;
//   coords: ICoords[][] | null;
//   createDate?: string | Date | null;
//   owner?: ILanguageEntity | null;
//   distanceFromRoad?: string;
//   communicationAndInternet?: ILanguageEntity | null;
//   address?: ILanguageEntity | null;
//   photo?: string | null;
//   sumInvestments?: string | null;
//   services?: ILanguageEntity[] | null;
//   directionActivity?: ILanguageEntity | null;
//   availableEdit?: boolean;
//   nearestCity?: string | null;
//   remoteId?: string | null;
//   minInvestCost?: number | null;
//   visualType: string | null;
//   accessRoads?: boolean;
//   site?: ILanguageEntity | null;
//   additionalInvestment?: number | null;
//   rentCost?: ILanguageEntity | null;
//   contactAdministrator?: ILanguageEntity | null;
//   industries?: IIndustryDocument[] | null;
//   expandability?: boolean;
//   freeAreas?: ILanguageEntity | null;
//   realEstateOnSite?: ILanguageEntity | null;
//   usageRestrictions?: ILanguageEntity | null;
//   time?: ILanguageEntity | null;
//   category: ICategoryDocument | string | null;
//   totalArea?: number | null;
// }> => {
//   if (!id) {
//     throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'ID объекта не указан');
//   }
//
//   // Находим документ и приводим к plain JS-объекту (.lean())
//   const entity = (await ObjectEntityModel.findById(
//     id,
//   ).lean()) as IObjectEntity | null;
//
//   if (!entity) {
//     throw new ApiError(HTTP_STATUS.NOT_FOUND, `Объект с id="${id}" не найден`);
//   }
//
//   // Параллельно загружаем вложенные документы (или null, если поля не указаны)
//   const [
//     categoryDoc,
//     industryDoc,
//     landCategoryDoc,
//     landTenureDoc,
//     typeOfOwnershipDoc,
//   ] = await Promise.all<
//     | (ICategoryDocument | null)
//     | (IIndustryDocument | null)
//     | (ILandCategoryDocument | null)
//     | (ILandTenureDocument | null)
//     | (ITypeOfOwnershipDocument | null)
//   >([
//     entity.category
//       ? (CategoryModel.findById(
//           entity.category,
//         ).lean() as Promise<ICategoryDocument>)
//       : Promise.resolve(null),
//     entity.industry
//       ? (IndustryModel.findById(
//           entity.industry,
//         ).lean() as Promise<IIndustryDocument>)
//       : Promise.resolve(null),
//     entity.landCategory
//       ? (LandCategoryModel.findById(
//           entity.landCategory,
//         ).lean() as Promise<ILandCategoryDocument>)
//       : Promise.resolve(null),
//     entity.landTenure
//       ? (LandTenureModel.findById(
//           entity.landTenure,
//         ).lean() as Promise<ILandTenureDocument>)
//       : Promise.resolve(null),
//     entity.typeOfOwnership
//       ? (TypeOfOwnershipModel.findById(
//           entity.typeOfOwnership,
//         ).lean() as Promise<ITypeOfOwnershipDocument>)
//       : Promise.resolve(null),
//   ]);
//
//   // Формируем новый объект, убирая из него строковые ссылки и вставляя документы
//   const {
//     category, // string
//     industry, // string
//     landCategory, // string
//     landTenure, // string
//     typeOfOwnership, // string
//     ...rest // все остальные поля IObjectEntity
//   } = entity;
//
//   return {
//     ...rest,
//     category,
//     industry,
//     landCategory,
//     landTenure,
//     typeOfOwnership,
//   };
// };

export {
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
  // getObjEntityToId,
};
