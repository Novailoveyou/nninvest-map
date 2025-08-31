import { globalConfig } from '../../config/globalConfig';
import { TYPE_OBJECT } from '../../Map/enums/typeObject';

export const FIELDS_OBJECT = {
    TITLE: 'title',
    TYPE: 'type',
    CATEGORY: 'category',
    STATE_OBJECT: 'stateObject',
    TYPE_AREA: 'typeArea',
    ADDRESS: 'address',
    LINK: 'link',
    PHOTO: 'photo',
    VISUAL_TYPE: 'visualType',
    COLOR: 'color',
    WEIGHT: 'weight',
    COORDS: 'coords',
    SUM_INVESTMENTS: 'sumInvestments',
    OWNER: 'owner',
    CONTACT: 'contact',
    PHONE: 'phone',
    ACCESS_ROADS: 'accessRoads',
    SEPARATE_ENTRY: 'separateEntry',
    STATUS: 'status',
    TYPE_OF_OWNERSHIP: 'typeOfOwnership',
    AREA: 'area',
    CADASTRAL_NUMBER: 'cadastralNumber',
    DOP_INFO: 'dopInfo',
    DISTANCE_TO_NN: 'distanceToNN',
    MUNICIPAL_AREA: 'municipalArea',
    INDUSTRY: 'industry',

    PRIVILEGES: 'privileges',
    SPECIALIZATION: 'specialization',
    MANUFACTURED_PRODUCTS: 'manufacturedProducts',
    WORKPLACES_COUNT: 'workplacesCount',
    LAND_CATEGORY: 'landCategory',
    LAND_TENURE: 'landTenure',
    FREE_AREAS: 'freeAreas',
    RESIDENTS_COUNT: 'residentsCount',
    EXPANDABILITY: 'expandability',
    IS_INVEST_SUPPORT: 'isInvestSupport',
    SPECIAL_PURPOSE: 'specialPurpose',
    PROVISION_TERMS: 'provisionTerms',
    DISTANCE_FROM_ROAD: 'distanceFromRoad',
    TRANSPORT_INFRASTRUCTURE_AVAILABILITY: 'transportInfrastructureAvailability',
    HEAT_SUPPLY: 'heatSupply',
    GAS_SUPPLY: 'gasSupply',
    POWER_SUPPLY: 'powerSupply',
    WATER_SUPPLY: 'waterSupply',
    WATER_DISPOSAL: 'waterDisposal',
    REAL_ESTATE_ON_SITE: 'realEstateOnSite',
    USAGE_RESTRICTIONS: 'usageRestrictions',
    ADDITIONAL_INVESTMENT: 'additionalInvestment',

    DIRECTION_ACTIVITY: 'directionActivity',
    SITE: 'site',
    TAXES: 'taxes',
    FEATURES: 'features',

    HAZARD_CLASS: 'hazardClass',
    RENT_COST: 'rentCost',
    CADASTRAL_COST: 'cadastralCost',
    RESTRICTIONS: 'restrictions',

    COMMUNICATION_AND_INTERNET: 'communicationAndInternet',
    TAXES_FIELD: 'taxesField',
    TERRITORIAL_ZONES: 'territorialZones',

    CREATE_DATE_OBJECT: 'createDateObject',
    EXTERNAL_CODE: 'externalCode',
    NEAREST_CITY: 'nearestCity',
    DOCUMENTS: 'documents',
    VALIDITY_YEARS: 'validityYears',
    TOTAL_AREA: 'totalArea',
    POSSIBILITY_PURCHASING: 'possibilityPurchasingObject',
    INDUSTRIES: 'industries',
    SERVICES: 'services',
    ADDITIONAL_SERVICES: 'additionalServices',
    ADMINISTRATOR: 'administrator',
    ADDRESS_ADMINISTRATOR: 'addressAdministrator',
    CONTACT_ADMINISTRATOR: 'contactAdministrator',
    TIME: 'time',
    AVAILABILITY_FREE_CUSTOM_ZONE_REGIME: 'availabilityFreeCustomZoneRegime',
    RESIDENT_CONDITION: 'residentCondition',
    MIN_INVEST_COST: 'minInvestCost',
    APPLICATION_FORM: 'applicationForm',
    GEOTYPE: 'geoType',

    LAYER: 'layer',
};

const TARIFF_VALIDATION = [
    {
        field: FIELDS_OBJECT.STATUS,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.TITLE,
        required: true,
        language: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.TYPE,
        required: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.CATEGORY,
        required: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.MUNICIPAL_AREA,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.FEATURES,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
        required: false,
        clients: ['khv', 'nn'],
    },
].filter(
    (el) =>
        !globalConfig.templateFolder ||
        el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
);

const RAILWAY_VALIDATION = [
    {
        field: FIELDS_OBJECT.STATUS,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.TITLE,
        required: true,
        language: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.TYPE,
        required: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.CATEGORY,
        required: true,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.MUNICIPAL_AREA,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.FEATURES,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.PHOTO,
        required: false,
        clients: ['khv', 'nn'],
    },
    {
        field: FIELDS_OBJECT.LAYER,
        required: true,
        clients: ['khv', 'nn'],
    },
].filter(
    (el) =>
        !globalConfig.templateFolder ||
        el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
);

export const OBJECT_UPDATE_VALIDATION = {
    [TYPE_OBJECT.INVESTMENT_OBJECT.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DOP_INFO,
            required: false,
            language: true,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.STATE_OBJECT,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDRESS,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        // {
        //     field: FIELDS_OBJECT.LINK,
        //     required: true,
        //     language: true,
        //     clients: ['khv', 'nn'],
        // },
        {
            field: FIELDS_OBJECT.PHOTO,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.VISUAL_TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SUM_INVESTMENTS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.INDUSTRY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDITIONAL_INVESTMENT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.INVESTMENT_SITE.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDRESS,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        // {
        //     field: FIELDS_OBJECT.LINK,
        //     required: true,
        //     language: true,
        //     clients: ['khv', 'nn'],
        // },
        {
            field: FIELDS_OBJECT.PHOTO,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.VISUAL_TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DISTANCE_TO_NN,
            required: false,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.PROPERTY.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDRESS,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.OWNER,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CONTACT,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.PHONE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ACCESS_ROADS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SEPARATE_ENTRY,
            required: false,
            clients: ['khv'],
        },
        {
            field: FIELDS_OBJECT.TYPE_OF_OWNERSHIP,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.PHOTO,
            required: false,
            clients: ['khv', 'nn'],
        },
        // {
        //     field: FIELDS_OBJECT.LINK,
        //     required: true,
        //     language: true,
        //     clients: ['khv', 'nn'],
        // },
        {
            field: FIELDS_OBJECT.DOP_INFO,
            required: false,
            language: true,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE_AREA,
            required: true,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.AREA,
            required: true,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.CADASTRAL_NUMBER,
            required: false,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.VISUAL_TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DISTANCE_TO_NN,
            required: true,
            clients: ['nn'],
        },
        {
            field: FIELDS_OBJECT.PRIVILEGES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SPECIALIZATION,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MANUFACTURED_PRODUCTS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WORKPLACES_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.LAND_CATEGORY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.LAND_TENURE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.FREE_AREAS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENTS_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.USAGE_RESTRICTIONS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.EXPANDABILITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SPECIAL_PURPOSE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.PROVISION_TERMS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DISTANCE_FROM_ROAD,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.HEAT_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.GAS_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.POWER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_DISPOSAL,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.REAL_ESTATE_ON_SITE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.HAZARD_CLASS,
            required: true,
            language: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RENT_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CADASTRAL_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESTRICTIONS,
            required: false,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.COMMUNICATION_AND_INTERNET,
            required: false,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TAXES_FIELD,
            required: false,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TERRITORIAL_ZONES,
            required: false,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.TASED.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.HEAT_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.GAS_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.POWER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_DISPOSAL,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENTS_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SITE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TAXES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.FEATURES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.SEZ.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.FREE_AREAS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.HEAT_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.GAS_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.POWER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_SUPPLY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.WATER_DISPOSAL,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.AREA,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DIRECTION_ACTIVITY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENTS_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SITE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TAXES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.FEATURES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.TARIFF.value]: TARIFF_VALIDATION,
    [TYPE_OBJECT.MINERAL.value]: TARIFF_VALIDATION,
    [TYPE_OBJECT.ENGINEERING.value]: TARIFF_VALIDATION,
    [TYPE_OBJECT.ELECTRICITY_OBJECT.value]: RAILWAY_VALIDATION,
    [TYPE_OBJECT.RAILWAY.value]: RAILWAY_VALIDATION,
    [TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value]: RAILWAY_VALIDATION,
    [TYPE_OBJECT.BUSINESS_INCUBATORS.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TAXES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.EXTERNAL_CODE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.NEAREST_CITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENTS_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DOCUMENTS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CREATE_DATE_OBJECT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.VALIDITY_YEARS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RENT_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.POSSIBILITY_PURCHASING,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.INDUSTRIES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESTRICTIONS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SERVICES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDITIONAL_SERVICES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDRESS_ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CONTACT_ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SITE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TIME,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENT_CONDITION,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MIN_INVEST_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.APPLICATION_FORM,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.GEOTYPE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.PHOTO,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.INDUSTRY,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
    [TYPE_OBJECT.CLUSTER_DEVELOPMENT.value]: [
        {
            field: FIELDS_OBJECT.STATUS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TITLE,
            required: true,
            language: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TYPE,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CATEGORY,
            required: true,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MUNICIPAL_AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TAXES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.IS_INVEST_SUPPORT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.EXTERNAL_CODE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.NEAREST_CITY,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENTS_COUNT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.DOCUMENTS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CREATE_DATE_OBJECT,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.VALIDITY_YEARS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.AREA,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RENT_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.POSSIBILITY_PURCHASING,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.INDUSTRIES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESTRICTIONS,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SERVICES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDITIONAL_SERVICES,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.ADDRESS_ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.CONTACT_ADMINISTRATOR,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.SITE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.TIME,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.RESIDENT_CONDITION,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.MIN_INVEST_COST,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.APPLICATION_FORM,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.GEOTYPE,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.PHOTO,
            required: false,
            clients: ['khv', 'nn'],
        },
        {
            field: FIELDS_OBJECT.INDUSTRY,
            required: false,
            clients: ['khv', 'nn'],
        },
    ].filter(
        (el) =>
            !globalConfig.templateFolder ||
            el.clients.findIndex((client) => client === globalConfig.templateFolder) !== -1,
    ),
};
