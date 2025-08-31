import * as mongoose from 'mongoose';
import { CategoryDTOInterface } from './category';
import { CoordsInterface } from './coords';
import { IndustryInterface } from './industry';
import { LanguageEntityInterface } from './language';
import { StateObjectDTOInterface } from './stateObject';

export interface ObjectEntityObjectDTOInterface {
    id: string;
    type: string | null;
    category: CategoryDTOInterface | null;
    stateObject: StateObjectDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    photo?: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    sumInvestments?: string | null;
    municipalArea?: string | null;
    industry?: string | null;
    createDate?: string | null;
    status?: string | null;
    availableEdit?: boolean;
    dopInfo?: LanguageEntityInterface | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    landCategory?: string | null;
    landTenure?: string | null;

    expandability?: boolean;
    distanceFromRoad?: string;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    //Вид разрешенного использования (текстовое поле)
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;
    usageRestrictions?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;
}

export interface ObjectEntitySiteDTOInterface {
    id: string;
    type: string | null;
    category: CategoryDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    photo?: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    createDate?: string | null;
    status?: string | null;
    availableEdit?: boolean;
    typeOfOwnership?: string | null;
    area?: number | null;
    distanceToNN?: number | null;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    landCategory?: string | null;
    landTenure?: string | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    expandability?: boolean;
    //Вид разрешенного использования (текстовое поле)
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    distanceFromRoad?: string;
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;
    usageRestrictions?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;
}

export interface ObjectEntityPropertyDTOInterface {
    id: string;
    type: string | null;
    category: CategoryDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    owner: LanguageEntityInterface | null;
    contact: LanguageEntityInterface | null;
    phone: LanguageEntityInterface | null;
    heating: boolean;
    gas: boolean;
    accessRoads: boolean;
    separateEntry: boolean;
    typeOfOwnership: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    createDate?: string | null;
    status?: string | null;
    cadastralNumber?: LanguageEntityInterface | null;
    availableEdit?: boolean;
    area?: string | null;
    photo?: string | null;
    dopInfo?: LanguageEntityInterface | null;
    typeArea?: string | null;
    distanceToNN?: number | null;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    landCategory?: string | null;
    landTenure?: string | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    expandability?: boolean;
    //Вид разрешенного использования (текстовое поле)
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    distanceFromRoad?: string;
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;
    usageRestrictions?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;

    cadastralCost?: Number | null;
    rentCost?: LanguageEntityInterface | null;
    hazardClass?: LanguageEntityInterface | null;
    restrictions?: LanguageEntityInterface | null;
    communicationAndInternet?: LanguageEntityInterface | null;
    taxesField?: LanguageEntityInterface | null;
    territorialZones?: LanguageEntityInterface | null;
}

export interface ObjectEntityTasedDTOInterface {
    id: string;
    type: string | null;
    phone: LanguageEntityInterface | null;
    category: CategoryDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    owner: LanguageEntityInterface | null;
    contact: LanguageEntityInterface | null;
    heating: boolean;
    gas: boolean;
    accessRoads: boolean;
    separateEntry: boolean;
    typeOfOwnership: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    createDate?: string | null;
    status?: string | null;
    availableEdit?: boolean;
    area?: string | null;
    photo?: string | null;
    dopInfo?: LanguageEntityInterface | null;
    typeArea?: string | null;
    distanceToNN?: number | null;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    landCategory?: string | null;
    landTenure?: string | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    expandability?: boolean;
    //Вид разрешенного использования (текстовое поле)
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    distanceFromRoad?: string;
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;
    usageRestrictions?: LanguageEntityInterface | null;

    taxes?: ITableItem[];
    features?: ITableItem[];
    site?: LanguageEntityInterface | null;
    directionActivity?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;
}

export interface ObjectEntityBusinessIncubatorsDTOInterface {
    id: string;
    type: string | null;
    status?: string | null;
    isInvestSupport?: boolean;
    externalCode?: string | null;
    category: string | null;
    title: LanguageEntityInterface | null;
    municipalArea?: string | null;
    nearestCity?: string | null;
    residentsCount?: LanguageEntityInterface | null;
    photos?: string[] | null;
    documents?: any[] | null;
    createDate?: Date | null;
    createDateObject?: string;
    validityYears?: string | null;
    totalArea?: number | null
    coords: CoordsInterface[][] | null;
    rentCost?: LanguageEntityInterface | null;
    possibilityPurchasingObject?: boolean | null;
    industries?: IndustryInterface[] | null;
    restrictions?: LanguageEntityInterface | null;
    services?: LanguageEntityInterface[] | null;
    additionalServices?: LanguageEntityInterface[] | null;
    administrator?: LanguageEntityInterface | null;
    addressAdministrator?: LanguageEntityInterface | null;
    contactAdministrator?: LanguageEntityInterface | null;
    site?: LanguageEntityInterface | null;
    time?: LanguageEntityInterface | null;
    availabilityFreeCustomZoneRegime?: boolean | null;
    residentCondition?: LanguageEntityInterface | null;
    minInvestCost?: number | null;
    applicationForm?: LanguageEntityInterface | null;
    geoType?: any | null;
}

export interface ObjectEntityClusterDevelopmentDTOInterface {
    id: string;
    type: string | null;
    status?: string | null;
    isInvestSupport?: boolean;
    externalCode?: string | null;
    category: string | null;
    title: LanguageEntityInterface | null;
    municipalArea?: string | null;
    nearestCity?: string | null;
    residentsCount?: LanguageEntityInterface | null;
    photos?: string[] | null;
    documents?: any[] | null;
    createDate?: Date | null;
    createDateObject?: string;
    validityYears?: string | null;
    totalArea?: number | null
    coords: CoordsInterface[][] | null;
    rentCost?: LanguageEntityInterface | null;
    possibilityPurchasingObject?: boolean | null;
    industries?: IndustryInterface[] | null;
    restrictions?: LanguageEntityInterface | null;
    services?: LanguageEntityInterface[] | null;
    additionalServices?: LanguageEntityInterface[] | null;
    administrator?: LanguageEntityInterface | null;
    addressAdministrator?: LanguageEntityInterface | null;
    contactAdministrator?: LanguageEntityInterface | null;
    site?: LanguageEntityInterface | null;
    time?: LanguageEntityInterface | null;
    availabilityFreeCustomZoneRegime?: boolean | null;
    residentCondition?: LanguageEntityInterface | null;
    minInvestCost?: number | null;
    applicationForm?: LanguageEntityInterface | null;
    geoType?: any | null;
}

export interface ObjectEntitySezDTOInterface {
    id: string;
    type: string | null;
    phone: LanguageEntityInterface | null;
    category: CategoryDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    owner: LanguageEntityInterface | null;
    contact: LanguageEntityInterface | null;
    heating: boolean;
    gas: boolean;
    accessRoads: boolean;
    separateEntry: boolean;
    typeOfOwnership: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    createDate?: string | null;
    status?: string | null;
    availableEdit?: boolean;
    area?: string | null;
    photo?: string | null;
    dopInfo?: LanguageEntityInterface | null;
    typeArea?: string | null;
    distanceToNN?: number | null;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    landCategory?: string | null;
    landTenure?: string | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    expandability?: boolean;
    //Вид разрешенного использования (текстовое поле)
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    distanceFromRoad?: string;
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;
    usageRestrictions?: LanguageEntityInterface | null;

    taxes?: ITableItem[];
    features?: ITableItem[];
    site?: LanguageEntityInterface | null;
    directionActivity?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;
}

export interface ObjectEntityTariffDTOInterface {
    id: string;
    type: string | null;
    category: CategoryDTOInterface | null;
    address: LanguageEntityInterface | null;
    title: LanguageEntityInterface | null;
    owner: LanguageEntityInterface | null;
    contact: LanguageEntityInterface | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    createDate?: string | null;
    status?: string | null;
    availableEdit?: boolean;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    landCategory?: string | null;
    landTenure?: string | null;

    features?: ITableItem[];
    layer?: string | null;
}

export interface ObjectEntityMineralDTOInterface extends ObjectEntityTariffDTOInterface { }

export interface ObjectEntityEngineeringDTOInterface extends ObjectEntityTariffDTOInterface { }

export interface ObjectEntityInterface extends mongoose.Document {
    _id: string;
    isDefault?: boolean;
    remoteId?: string | null;
    type: string | null;
    category: string | null;
    stateObject?: string | null;
    address: LanguageEntityInterface;
    title: LanguageEntityInterface;
    photo?: string | null;
    visualType: string | null;
    color?: string | null;
    weight?: string | null;
    coords: CoordsInterface[][];
    sumInvestments?: string | null;
    owner?: LanguageEntityInterface;
    contact?: LanguageEntityInterface;
    phone?: LanguageEntityInterface;
    heating?: boolean;
    gas?: boolean;
    accessRoads?: boolean;
    separateEntry?: boolean;
    typeOfOwnership?: string | null;
    createDate?: string;
    createDateObject?: string;
    status?: string | null;
    cadastralNumber?: LanguageEntityInterface | null;
    area?: string | null;
    dopInfo?: LanguageEntityInterface | null;
    typeArea?: string | null;
    distanceToNN?: number | null;
    municipalArea?: string | null;
    industry?: string | null;
    photos?: string[] | null;
    photoComments?: any[] | null;
    isInvestSupport?: boolean;

    privileges?: LanguageEntityInterface | null;
    specialization?: LanguageEntityInterface | null;
    manufacturedProducts?: LanguageEntityInterface | null;
    workplacesCount?: LanguageEntityInterface | null;
    landCategory?: string | null;
    landTenure?: string | null;
    freeAreas?: LanguageEntityInterface | null;
    residentsCount?: LanguageEntityInterface | null;
    expandability?: boolean;
    //Вид разрешенного использования (текстовое поле)
    specialPurpose?: LanguageEntityInterface | null;
    provisionTerms?: LanguageEntityInterface | null;
    distanceFromRoad?: string;
    transportInfrastructureAvailability?: LanguageEntityInterface | null;
    heatSupply?: LanguageEntityInterface | null;
    gasSupply?: LanguageEntityInterface | null;
    powerSupply?: LanguageEntityInterface | null;
    waterSupply?: LanguageEntityInterface | null;
    waterDisposal?: LanguageEntityInterface | null;
    realEstateOnSite?: LanguageEntityInterface | null;

    features?: ITableItem[];
    taxes?: ITableItem[];
    site?: LanguageEntityInterface | null;
    directionActivity?: LanguageEntityInterface | null;

    additionalInvestment?: number | null;

    cadastralCost?: Number | null;
    rentCost?: LanguageEntityInterface | null;
    hazardClass?: LanguageEntityInterface | null;
    restrictions?: LanguageEntityInterface | null;
    communicationAndInternet?: LanguageEntityInterface;
    taxesField?: LanguageEntityInterface;
    territorialZones?: LanguageEntityInterface;

    externalCode?: string | null;
    nearestCity?: string | null
    documents?: any[] | null;
    validityYears?: string | null;
    totalArea?: number | null;
    possibilityPurchasingObject?: boolean | null;
    industries?: IndustryInterface[] | null;
    services?: LanguageEntityInterface[] | null;
    additionalServices?: LanguageEntityInterface[] | null;
    administrator?: LanguageEntityInterface | null;
    addressAdministrator?: LanguageEntityInterface | null;
    contactAdministrator?: LanguageEntityInterface | null;
    time?: LanguageEntityInterface | null;
    availabilityFreeCustomZoneRegime?: boolean | null;
    residentCondition?: LanguageEntityInterface | null;
    minInvestCost?: number | null;
    applicationForm?: LanguageEntityInterface | null;
    geoType?: any | null;
    layer?: string | null;
}

export interface ITableItem {
    name: LanguageEntityInterface;
    value: LanguageEntityInterface;
}

export type AnyObjectsType = ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface
    | ObjectEntityPropertyDTOInterface | ObjectEntityTasedDTOInterface | ObjectEntityTariffDTOInterface |
    ObjectEntityMineralDTOInterface | ObjectEntityEngineeringDTOInterface | ObjectEntitySezDTOInterface |
    ObjectEntityBusinessIncubatorsDTOInterface | ObjectEntityClusterDevelopmentDTOInterface;

export type AnyPromisetype = Promise<ObjectEntityObjectDTOInterface> | Promise<ObjectEntitySiteDTOInterface>
    | Promise<ObjectEntityPropertyDTOInterface> | Promise<ObjectEntityTariffDTOInterface>
    | Promise<ObjectEntityEngineeringDTOInterface> | Promise<ObjectEntityMineralDTOInterface>
    | Promise<ObjectEntityBusinessIncubatorsDTOInterface> | Promise<ObjectEntityClusterDevelopmentDTOInterface>;