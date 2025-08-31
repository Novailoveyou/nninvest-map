import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface ICategory {
  name: ILanguageEntity;
  fullName?: ILanguageEntity | null;
  type: string | null;
  category: string | null;
  color: string | null;
  parentId?: string | null;
  status: string;
}
interface ICategoryDTO extends ICategory {
  [index: string]: unknown;
  id?: string | null;
  objectsCount?: number;
  child?: ICategoryDTO[] | null;
}

interface ICategoryDocument extends ICategory, Document {
  [index: string]: unknown;
  _id: string;
  id?: string;
}

type TCategory =
  | 'TRANSPORT_LOGIC'
  | 'ENGINEERING_INFRA'
  | 'COMMUNAL_INFRA'
  | 'ENGINEERING_SECURITY'
  | 'TELE_INFRA'
  | 'SOCIAL_INFRA'
  | 'TOURISM_INFRA'
  | 'TOSER_KHAB'
  | 'TOSER_KMS'
  | 'TOSER_NIK'
  | 'PORT_VLAD'
  | 'ENGINEERING'
  | 'GAS_SUPPLY'
  | 'EDUCATION'
  | 'MEDICINE'
  | 'CULTURE'
  | 'SPORT'
  | 'SOCIAL_SECURITY'
  | 'MINERALS'
  | 'REFINING_COMPLEX'
  | 'INDUSTRY_COMPLEX'
  | 'ENGINEERING_METALLURGY'
  | 'FISHING_COMPLEX'
  | 'AGROINDUSTRIAL_COMPLEX'
  | 'CONSUMER_MARKET'
  | 'BUILDING_MATERIALS'
  | 'INFRASTRUCTURE_OBJECTS_TOSER_KHAB'
  | 'INVESTMENT_OBJECTS'
  | 'INVESTMENT_OBJECTS_TOSER_KHAB'
  | 'INFRASTRUCTURE_OBJECTS_TOSER_KMS'
  | 'INVESTMENT_OBJECTS_TOSER_KMS'
  | 'INFRASTRUCTURE_OBJECTS_TOSER_NIK'
  | 'INVESTMENT_OBJECTS_TOSER_NIK'
  | 'INNOVATION_INFRA';

type Range = {
  values: [number, number];
};

interface ICategoryFilterParams {
  industry?: string | null;
  sumInvests?: Range | null;
  additionalInvestment?: Range | null;
  typeOfOwnership?: string | null;
  type?: string | null;
  area?: Range;
  distanceToNN?: Range;
}

type TCategoryFilters = Record<string, ICategoryFilterParams>;

interface IGetCategoriesByGroupOptions {
  pageSize: number;
  pageNo: number;
  language: string;
  groupId?: string;
  showRemoved?: boolean;
}

interface IGetFilteredObjectsOptions {
  params?: ICategoryFilterParams;
  municipalArea?: string;
  landCategory?: string;
  isInvestSupport?: boolean;
  excludeTypes?: string[];
  layer?: string[];
  category?: string;
}

export {
  ICategory,
  ICategoryDTO,
  ICategoryDocument,
  TCategory,
  ICategoryFilterParams,
  TCategoryFilters,
  IGetCategoriesByGroupOptions,
  IGetFilteredObjectsOptions,
};
