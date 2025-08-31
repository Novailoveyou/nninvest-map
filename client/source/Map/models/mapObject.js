import TYPE_AREA from '../../Admin/enums/typeArea';
// import { CATEGORY_71 } from '../../assets/images/svg/Icon_CATEGORY_71.svg';
// import { CATEGORY_TASED } from '../../assets/images/svg/Icon_CATEGORY_TASED.svg';
import { STATUS_OBJECT } from '../enums/statusObject';
import { TYPE_OBJECT } from '../enums/typeObject';
// import { TYPE_OF_OWNERSHIP } from "../enums/typeOfOwnership";
import { VISUAL_TYPE_OBJECT } from '../enums/visualTypeObject';
import { WEIGHT_OBJECT } from '../enums/weight';
import { Category } from './category';

// function isAccessTextProp(text) {
//     if (text === null || text === undefined) {
//         return false;
//     }
//
//     return text.length > 0;
// }

/**
 * Модель объекта на карте
 */
export class MapObject {
    constructor(params) {
        this.id = params.id;
        this.type = params.type ? TYPE_OBJECT[params.type] : TYPE_OBJECT.PROPERTY;
        this.typeArea = params.typeArea ? TYPE_AREA[params.typeArea] : null;
        if (params.category) {
            this.category = params.category.id ? new Category(params.category) : params.category;
        } else {
            this.category = null;
        }
        this.stateObject = params.stateObject;
        this.address = params.address;
        this.title = params.title;
        this.dopInfo = params.dopInfo;
        // this.link = params.link;
        this.photo = params.photo;
        this.visualType = params.visualType
            ? VISUAL_TYPE_OBJECT[params.visualType]
            : VISUAL_TYPE_OBJECT.POINT;
        this.color = params.color;
        const DEFAULT_WEIGHT = 3;
        this.weight = params.weight ? WEIGHT_OBJECT[params.weight] : WEIGHT_OBJECT[DEFAULT_WEIGHT];
        this.coords = params.coords && params.coords.length ? params.coords : [];
        this.sumInvestments = params.sumInvestments;
        this.owner = params.owner;
        this.contact = params.contact;
        this.phone = params.phone;
        this.accessRoads = !!params.accessRoads;
        this.separateEntry = !!params.separateEntry;
        this.typeOfOwnership = params.typeOfOwnership;
        this.createDate = params.createDate ? new Date(params.createDate) : null;
        this.createDateObject = params.createDateObject;
        this.status = params.status ? STATUS_OBJECT[params.status] : null;
        this.availableEdit = params.availableEdit;
        this.area = params.area;
        this.cadastralNumber = params.cadastralNumber;
        this.distanceToNN = params.distanceToNN;
        this.municipalArea = params.municipalArea;
        this.layer = params.layer;
        this.industry = params.industry;
        this.photos = params.photos ? params.photos : [];
        this.photoComments = params.photoComments ? params.photoComments : [];

        this.gasSupply = params.gasSupply;
        this.heatSupply = params.heatSupply;
        this.powerSupply = params.powerSupply;
        this.waterSupply = params.waterSupply;
        this.waterDisposal = params.waterDisposal;
        this.expandability = !!params.expandability;
        this.isInvestSupport = !!params.isInvestSupport;
        this.distanceFromRoad = params.distanceFromRoad ? String(params.distanceFromRoad) : null;
        this.additionalInvestment = params.additionalInvestment
            ? String(params.additionalInvestment)
            : null;

        this.privileges = params.privileges;
        this.provisionTerms = params.provisionTerms;
        this.transportInfrastructureAvailability = params.transportInfrastructureAvailability;
        this.residentsCount = params.residentsCount;
        this.realEstateOnSite = params.realEstateOnSite;
        this.freeAreas = params.freeAreas;
        this.specialPurpose = params.specialPurpose;
        this.landTenure = params.landTenure ? params.landTenure : null;
        this.landCategory = params.landCategory ? params.landCategory : null;
        this.usageRestrictions = params.usageRestrictions ? params.usageRestrictions : null;

        this.features = params.features ? params.features : [];
        this.taxes = params.taxes ? params.taxes : [];
        this.site = params.site ? params.site : null;
        this.directionActivity = params.directionActivity ? params.directionActivity : null;

        this.cadastralCost = params.cadastralCost ? params.cadastralCost : null;
        this.rentCost = params.rentCost ? params.rentCost : null;
        this.hazardClass = params.hazardClass ? params.hazardClass : null;
        this.restrictions = params.restrictions ? params.restrictions : null;
        this.communicationAndInternet = params.communicationAndInternet
            ? params.communicationAndInternet
            : null;
        this.taxesField = params.taxesField ? params.taxesField : null;
        this.territorialZones = params.territorialZones ? params.territorialZones : null;

        this.externalCode = params.externalCode ? params.externalCode : null;
        this.nearestCity = params.nearestCity ? params.nearestCity : null;
        this.documents = params.documents ? params.documents : null;
        this.validityYears = params.validityYears ? params.validityYears : null;
        this.totalArea = params.totalArea ? params.totalArea : null;
        this.possibilityPurchasingObject = !!params.possibilityPurchasingObject;
        this.industries = params.industries ? params.industries : null;
        this.services = params.services ? params.services : null;
        this.additionalServices = params.additionalServices ? params.additionalServices : null;
        this.administrator = params.administrator ? params.administrator : null;
        this.addressAdministrator = params.addressAdministrator
            ? params.addressAdministrator
            : null;
        this.contactAdministrator = params.contactAdministrator
            ? params.contactAdministrator
            : null;
        this.time = params.time ? params.time : null;
        this.availabilityFreeCustomZoneRegime = !!params.availabilityFreeCustomZoneRegime;
        this.residentCondition = params.residentCondition ? params.residentCondition : null;
        this.minInvestCost = params.minInvestCost ? params.minInvestCost : null;
        this.applicationForm = params.applicationForm ? params.applicationForm : null;
        this.geoType = params.geoType ? params.geoType : null;
    }

    convertToDTO() {
        let dto = {};

        if (this.id) {
            dto.id = this.id;
        }
        dto.title = this.title;
        dto.type = this.type.value;
        // dto.categoryId = this.category ? this.category.id : null;

        if (this.category) {
            dto.categoryId = this.category.id ? this.category.id : this.category;
        } else {
            dto.categoryId = null;
        }
        // console.log("MapObject -> convertToDTO -> this.category", this.category, dto.categoryId);

        dto.address = this.address;
        dto.visualType = this.visualType ? this.visualType.value : null;
        dto.status = this.status ? this.status.value : null;
        dto.photos = this.photos;
        dto.photoComments = this.photoComments;
        if (this.color) {
            dto.color = this.color;
        }
        if (this.weight) {
            dto.weight = this.weight.value;
        }
        dto.coords = this.coords && this.coords.length ? this.coords : [];
        dto.isInvestSupport = this.isInvestSupport;

        switch (this.type.value) {
            case TYPE_OBJECT.INVESTMENT_OBJECT.value:
                return this.convertToDTOObject(dto);
            case TYPE_OBJECT.INVESTMENT_SITE.value:
                return this.convertToDTOSite(dto);
            case TYPE_OBJECT.PROPERTY.value:
                return this.convertToDTOProperty(dto);
            case TYPE_OBJECT.TASED.value:
                return this.convertToDTOTased(dto);
            case TYPE_OBJECT.SEZ.value:
                return this.convertToDTOSez(dto);
            case TYPE_OBJECT.BUSINESS_INCUBATORS.value:
                return this.convertToDTOBusinessIncubators(dto);
            case TYPE_OBJECT.CLUSTER_DEVELOPMENT.value:
                return this.convertToDTOClusterDevelopment(dto);
            case TYPE_OBJECT.TARIFF.value:
            case TYPE_OBJECT.MINERAL.value:
            case TYPE_OBJECT.ENGINEERING.value:
                return this.convertToDTOTariff(dto);
            case TYPE_OBJECT.ELECTRICITY_OBJECT.value:
            case TYPE_OBJECT.RAILWAY.value:
            case TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value:
                return this.convertToDTORailway(dto);
            default:
                return this.convertToDTOObject(dto);
        }
    }

    convertToDTOObject(dto) {
        dto.stateObjectId = this.stateObject
            ? this.stateObject.id || this.stateObject.value || this.stateObject
            : null;
        // dto.link = this.link;
        dto.photo = this.photo;
        dto.dopInfo = this.dopInfo;
        dto.sumInvestments = this.sumInvestments ? this.sumInvestments : null;

        if (this.industry) {
            dto.industry = this.industry.value ? this.industry.value : this.industry;
        } else {
            dto.industry = null;
        }
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        if (this.typeOfOwnership) {
            dto.typeOfOwnership = this.typeOfOwnership.value
                ? this.typeOfOwnership.value
                : this.typeOfOwnership;
        } else {
            dto.typeOfOwnership = null;
        }
        dto.distanceToNN = Number(this.distanceToNN);

        // dto.industry = this.industry ? this.industry.value : null;
        // dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;
        dto.additionalInvestment = this.additionalInvestment
            ? Number(this.additionalInvestment.replace(',', '.'))
            : 0;
        return dto;
    }

    convertToDTOSite(dto) {
        dto.stateObjectId = this.stateObject ? this.stateObject.id : null;
        // dto.link = this.link;
        dto.photo = this.photo;
        dto.separateEntry = !!this.separateEntry;
        dto.gasSupply = Number(this.gasSupply);
        dto.heatSupply = Number(this.heatSupply);
        dto.powerSupply = Number(this.powerSupply);
        dto.waterSupply = Number(this.waterSupply);
        dto.waterDisposal = Number(this.waterDisposal);

        // dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        dto.distanceFromRoad = this.distanceFromRoad
            ? this.distanceFromRoad.replace(',', '.')
            : '0';

        dto.privileges = this.privileges ? this.privileges : null;
        dto.provisionTerms = this.provisionTerms ? this.provisionTerms : null;
        dto.transportInfrastructureAvailability = this.transportInfrastructureAvailability
            ? this.transportInfrastructureAvailability
            : null;
        dto.residentsCount = this.residentsCount ? this.residentsCount : null;
        dto.realEstateOnSite = this.realEstateOnSite ? this.realEstateOnSite : null;
        dto.freeAreas = this.freeAreas ? this.freeAreas : null;
        dto.specialPurpose = this.specialPurpose ? this.specialPurpose : null;

        if (this.expandability) {
            dto.expandability =
                this.expandability.value !== undefined
                    ? this.expandability.value
                    : this.expandability;
        } else {
            dto.expandability = null;
        }

        // dto.expandability = this.expandability ? this.expandability.value : null;

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }

        // dto.landTenure = this.landTenure ? this.landTenure.value : null;
        // dto.landCategory = this.landCategory ? this.landCategory.value : null;
        dto.usageRestrictions = this.usageRestrictions ? this.usageRestrictions : null;
        return dto;
    }

    convertToDTOTariff(dto) {
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }

        dto.features = this.features
            ? this.features.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        return dto;
    }

    convertToDTORailway(dto) {
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }
        if (this.layer) {
            dto.layer = this.layer.value ? this.layer.value : this.layer;
        } else {
            dto.layer = null;
        }

        dto.features = this.features
            ? this.features.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        return dto;
    }

    convertToDTOTased(dto) {
        dto.owner = this.owner;
        dto.contact = this.contact;
        dto.phone = this.phone;
        dto.photo = this.photo;
        // dto.link = this.link;
        dto.area = this.area ? this.area : 0;
        dto.accessRoads = !!this.accessRoads;

        dto.cadastralNumber = this.cadastralNumber;
        dto.dopInfo = this.dopInfo;

        if (this.typeOfOwnership) {
            dto.typeOfOwnership = this.typeOfOwnership.value
                ? this.typeOfOwnership.value
                : this.typeOfOwnership;
        } else {
            dto.typeOfOwnership = null;
        }

        // dto.typeOfOwnership = this.typeOfOwnership ? this.typeOfOwnership.value : null;
        dto.typeArea = this.typeArea ? this.typeArea.value : TYPE_AREA.BROWNFIELD.value;

        dto.distanceToNN = Number(this.distanceToNN);

        dto.separateEntry = !!this.separateEntry;
        dto.gasSupply = this.gasSupply;
        dto.heatSupply = this.heatSupply;
        dto.powerSupply = this.powerSupply;
        dto.waterSupply = this.waterSupply;
        dto.waterDisposal = this.waterDisposal;

        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        // dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;
        dto.distanceFromRoad =
            this.distanceFromRoad !== null || this.distanceFromRoad !== undefined
                ? String(this.distanceFromRoad).replace(',', '.')
                : 0;

        dto.privileges =
            this.privileges !== null || this.privileges !== undefined ? this.privileges : null;
        dto.provisionTerms = this.provisionTerms ? this.provisionTerms : null;
        dto.transportInfrastructureAvailability = this.transportInfrastructureAvailability
            ? this.transportInfrastructureAvailability
            : null;
        dto.residentsCount =
            this.residentsCount !== null || this.residentsCount !== undefined
                ? this.residentsCount
                : null;
        dto.realEstateOnSite = this.realEstateOnSite ? this.realEstateOnSite : null;
        dto.freeAreas =
            this.freeAreas !== null || this.freeAreas !== undefined ? this.freeAreas : null;
        dto.specialPurpose = this.specialPurpose ? this.specialPurpose : null;

        if (this.expandability) {
            dto.expandability =
                this.expandability.value !== undefined
                    ? this.expandability.value
                    : this.expandability;
        } else {
            dto.expandability = null;
        }
        // dto.expandability = this.expandability ? this.expandability.value : null;
        // dto.landTenure = this.landTenure ? this.landTenure.value : null;
        // dto.landCategory = this.landCategory ? this.landCategory.value : null;

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }

        dto.taxes = this.taxes
            ? this.taxes.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        dto.features = this.features
            ? this.features.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        dto.site = this.site ? this.site : null;
        dto.directionActivity = this.directionActivity ? this.directionActivity : null;

        dto.usageRestrictions = this.usageRestrictions ? this.usageRestrictions : null;
        return dto;
    }

    convertToDTOSez(dto) {
        dto.owner = this.owner;
        dto.contact = this.contact;
        dto.phone = this.phone;
        dto.photo = this.photo;
        // dto.link = this.link;
        dto.area = this.area ? this.area : 0;
        dto.accessRoads = !!this.accessRoads;

        dto.cadastralNumber = this.cadastralNumber;
        dto.dopInfo = this.dopInfo;

        if (this.typeOfOwnership) {
            dto.typeOfOwnership = this.typeOfOwnership.value
                ? this.typeOfOwnership.value
                : this.typeOfOwnership;
        } else {
            dto.typeOfOwnership = null;
        }

        // dto.typeOfOwnership = this.typeOfOwnership ? this.typeOfOwnership.value : null;
        dto.typeArea = this.typeArea ? this.typeArea.value : TYPE_AREA.BROWNFIELD.value;

        dto.distanceToNN = Number(this.distanceToNN);

        dto.separateEntry = !!this.separateEntry;
        dto.gasSupply = this.gasSupply;
        dto.heatSupply = this.heatSupply;
        dto.powerSupply = this.powerSupply;
        dto.waterSupply = this.waterSupply;
        dto.waterDisposal = this.waterDisposal;

        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        // dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;
        dto.distanceFromRoad =
            this.distanceFromRoad !== null || this.distanceFromRoad !== undefined
                ? String(this.distanceFromRoad).replace(',', '.')
                : 0;

        dto.privileges =
            this.privileges !== null || this.privileges !== undefined ? this.privileges : null;
        dto.provisionTerms = this.provisionTerms ? this.provisionTerms : null;
        dto.transportInfrastructureAvailability = this.transportInfrastructureAvailability
            ? this.transportInfrastructureAvailability
            : null;
        dto.residentsCount =
            this.residentsCount !== null || this.residentsCount !== undefined
                ? this.residentsCount
                : null;
        dto.realEstateOnSite = this.realEstateOnSite ? this.realEstateOnSite : null;
        dto.freeAreas =
            this.freeAreas !== null || this.freeAreas !== undefined ? this.freeAreas : null;
        dto.specialPurpose = this.specialPurpose ? this.specialPurpose : null;

        if (this.expandability) {
            dto.expandability =
                this.expandability.value !== undefined
                    ? this.expandability.value
                    : this.expandability;
        } else {
            dto.expandability = null;
        }
        // dto.expandability = this.expandability ? this.expandability.value : null;
        // dto.landTenure = this.landTenure ? this.landTenure.value : null;
        // dto.landCategory = this.landCategory ? this.landCategory.value : null;

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }

        dto.taxes = this.taxes
            ? this.taxes.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        dto.features = this.features
            ? this.features.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        dto.site = this.site ? this.site : null;
        dto.directionActivity = this.directionActivity ? this.directionActivity : null;

        dto.usageRestrictions = this.usageRestrictions ? this.usageRestrictions : null;
        return dto;
    }

    convertToDTOProperty(dto) {
        dto.owner = this.owner;
        dto.contact = this.contact;
        dto.phone = this.phone;
        dto.photo = this.photo;
        // dto.link = this.link;
        dto.area = this.area ? this.area : 0;
        dto.accessRoads = !!this.accessRoads;

        dto.cadastralNumber = this.cadastralNumber;
        dto.dopInfo = this.dopInfo;

        if (this.typeOfOwnership) {
            dto.typeOfOwnership = this.typeOfOwnership.value
                ? this.typeOfOwnership.value
                : this.typeOfOwnership;
        } else {
            dto.typeOfOwnership = null;
        }

        // dto.typeOfOwnership = this.typeOfOwnership ? this.typeOfOwnership.value : null;
        dto.typeArea = this.typeArea ? this.typeArea.value : TYPE_AREA.BROWNFIELD.value;

        dto.distanceToNN = Number(this.distanceToNN);

        dto.separateEntry = !!this.separateEntry;
        dto.gasSupply = this.gasSupply;
        dto.heatSupply = this.heatSupply;
        dto.powerSupply = this.powerSupply;
        dto.waterSupply = this.waterSupply;
        dto.waterDisposal = this.waterDisposal;

        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }

        // dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;
        dto.distanceFromRoad =
            this.distanceFromRoad !== null || this.distanceFromRoad !== undefined
                ? String(this.distanceFromRoad).replace(',', '.')
                : 0;

        dto.privileges =
            this.privileges !== null || this.privileges !== undefined ? this.privileges : null;
        dto.provisionTerms = this.provisionTerms ? this.provisionTerms : null;
        dto.transportInfrastructureAvailability = this.transportInfrastructureAvailability
            ? this.transportInfrastructureAvailability
            : null;
        dto.residentsCount =
            this.residentsCount !== null || this.residentsCount !== undefined
                ? this.residentsCount
                : null;
        dto.realEstateOnSite = this.realEstateOnSite ? this.realEstateOnSite : null;
        dto.freeAreas =
            this.freeAreas !== null || this.freeAreas !== undefined ? this.freeAreas : null;
        dto.specialPurpose = this.specialPurpose ? this.specialPurpose : null;

        if (this.expandability) {
            dto.expandability =
                this.expandability.value !== undefined
                    ? this.expandability.value
                    : this.expandability;
        } else {
            dto.expandability = null;
        }
        // dto.expandability = this.expandability ? this.expandability.value : null;
        // dto.landTenure = this.landTenure ? this.landTenure.value : null;
        // dto.landCategory = this.landCategory ? this.landCategory.value : null;

        if (this.landTenure) {
            dto.landTenure = this.landTenure.value ? this.landTenure.value : this.landTenure;
        } else {
            dto.landTenure = null;
        }
        if (this.landCategory) {
            dto.landCategory = this.landCategory.value
                ? this.landCategory.value
                : this.landCategory;
        } else {
            dto.landCategory = null;
        }
        if (this.cadastralCost) {
            dto.cadastralCost = this.cadastralCost.value
                ? this.cadastralCost.value
                : this.cadastralCost;
        } else {
            dto.cadastralCost = null;
        }
        if (this.rentCost) {
            dto.rentCost = this.rentCost.value ? this.rentCost.value : this.rentCost;
        } else {
            dto.rentCost = null;
        }
        if (this.hazardClass) {
            dto.hazardClass = this.hazardClass.value ? this.hazardClass.value : this.hazardClass;
        } else {
            dto.hazardClass = null;
        }
        if (this.restrictions) {
            dto.restrictions = this.restrictions.value
                ? this.restrictions.value
                : this.restrictions;
        } else {
            dto.restrictions = null;
        }

        if (this.communicationAndInternet) {
            dto.communicationAndInternet = this.communicationAndInternet.value
                ? this.communicationAndInternet.value
                : this.communicationAndInternet;
        } else {
            dto.communicationAndInternet = null;
        }
        if (this.taxesField) {
            dto.taxesField = this.taxesField.value ? this.taxesField.value : this.taxesField;
        } else {
            dto.taxesField = null;
        }
        if (this.territorialZones) {
            dto.territorialZones = this.territorialZones.value
                ? this.territorialZones.value
                : this.territorialZones;
        } else {
            dto.territorialZones = null;
        }

        dto.usageRestrictions = this.usageRestrictions ? this.usageRestrictions : null;
        return dto;
    }

    convertToDTOBusinessIncubators(dto) {
        if (this.externalCode) {
            dto.externalCode = this.externalCode;
        }
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }
        if (this.residentsCount) {
            dto.residentsCount = this.residentsCount;
        }
        if (this.isInvestSupport) {
            dto.isInvestSupport = this.isInvestSupport;
        }
        if (this.nearestCity) {
            dto.nearestCity = this.nearestCity;
        }
        if (this.site) {
            dto.site = this.site;
        }
        if (this.createDateObject) {
            dto.createDateObject = this.createDateObject;
        }
        if (this.documents) {
            dto.documents = this.documents;
        }
        if (this.validityYears) {
            dto.validityYears = this.validityYears;
        }
        if (this.totalArea) {
            dto.totalArea = this.totalArea;
        }
        if (this.area) {
            dto.area = this.area;
        }
        if (this.industry) {
            dto.industry = this.industry.value ? this.industry.value : this.industry;
        } else {
            dto.industry = null;
        }
        if (this.rentCost) {
            dto.rentCost = this.rentCost;
        }
        // if (this.possibilityPurchasingObject) {
        //     dto.possibilityPurchasingObject = String(this.possibilityPurchasingObject).toLowerCase() == 'yes' || 'да' ? true : false
        // }
        if (this.possibilityPurchasingObject) {
            dto.possibilityPurchasingObject =
                this.possibilityPurchasingObject.value !== undefined
                    ? this.possibilityPurchasingObject.value
                    : this.possibilityPurchasingObject;
        } else {
            dto.possibilityPurchasingObject = null;
        }
        if (this.industries) {
            dto.industries = this.industries;
        }
        if (this.services) {
            dto.services = this.services;
        }
        if (this.additionalServices) {
            dto.additionalServices = this.additionalServices;
        }
        if (this.administrator) {
            dto.administrator = this.administrator;
        }
        if (this.addressAdministrator) {
            dto.addressAdministrator = this.addressAdministrator;
        }
        if (this.contactAdministrator) {
            dto.contactAdministrator = this.contactAdministrator;
        }
        if (this.restrictions) {
            dto.restrictions = this.restrictions.value
                ? this.restrictions.value
                : this.restrictions;
        } else {
            dto.restrictions = null;
        }
        if (this.time) {
            dto.time = this.time;
        }
        // if (this.availabilityFreeCustomZoneRegime) {
        //     dto.availabilityFreeCustomZoneRegime = String(this.availabilityFreeCustomZoneRegime).toLowerCase() == 'yes' || 'да' ? true : false
        // }
        if (this.availabilityFreeCustomZoneRegime) {
            dto.availabilityFreeCustomZoneRegime =
                this.availabilityFreeCustomZoneRegime.value !== undefined
                    ? this.availabilityFreeCustomZoneRegime.value
                    : this.availabilityFreeCustomZoneRegime;
        } else {
            dto.availabilityFreeCustomZoneRegime = null;
        }
        if (this.residentCondition) {
            dto.residentCondition = this.residentCondition;
        }
        if (this.minInvestCost) {
            dto.minInvestCost = this.minInvestCost;
        }
        if (this.applicationForm) {
            dto.applicationForm = this.applicationForm;
        }
        if (this.geoType) {
            dto.geoType = this.geoType;
        }
        dto.taxes = this.taxes
            ? this.taxes.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        return dto;
    }

    convertToDTOClusterDevelopment(dto) {
        if (this.externalCode) {
            dto.externalCode = this.externalCode;
        }
        if (this.municipalArea) {
            dto.municipalArea = this.municipalArea.value
                ? this.municipalArea.value
                : this.municipalArea;
        } else {
            dto.municipalArea = null;
        }
        if (this.residentsCount) {
            dto.residentsCount = this.residentsCount;
        }
        if (this.isInvestSupport) {
            dto.isInvestSupport = this.isInvestSupport;
        }
        if (this.nearestCity) {
            dto.nearestCity = this.nearestCity;
        }
        if (this.site) {
            dto.site = this.site;
        }
        if (this.createDateObject) {
            dto.createDateObject = this.createDateObject;
        }
        if (this.documents) {
            dto.documents = this.documents;
        }
        if (this.validityYears) {
            dto.validityYears = this.validityYears;
        }
        if (this.totalArea) {
            dto.totalArea = this.totalArea;
        }
        if (this.area) {
            dto.area = this.area;
        }
        if (this.industry) {
            dto.industry = this.industry.value ? this.industry.value : this.industry;
        } else {
            dto.industry = null;
        }
        if (this.rentCost) {
            dto.rentCost = this.rentCost;
        }
        // if (this.possibilityPurchasingObject) {
        //     dto.possibilityPurchasingObject = String(this.possibilityPurchasingObject).toLowerCase() == 'yes' || 'да' ? true : false
        // }
        if (this.possibilityPurchasingObject) {
            dto.possibilityPurchasingObject =
                this.possibilityPurchasingObject.value !== undefined
                    ? this.possibilityPurchasingObject.value
                    : this.possibilityPurchasingObject;
        } else {
            dto.possibilityPurchasingObject = null;
        }
        if (this.industries) {
            dto.industries = this.industries;
        }
        if (this.services) {
            dto.services = this.services;
        }
        if (this.additionalServices) {
            dto.additionalServices = this.additionalServices;
        }
        if (this.administrator) {
            dto.administrator = this.administrator;
        }
        if (this.addressAdministrator) {
            dto.addressAdministrator = this.addressAdministrator;
        }
        if (this.contactAdministrator) {
            dto.contactAdministrator = this.contactAdministrator;
        }
        if (this.restrictions) {
            dto.restrictions = this.restrictions.value
                ? this.restrictions.value
                : this.restrictions;
        } else {
            dto.restrictions = null;
        }
        if (this.time) {
            dto.time = this.time;
        }
        // if (this.availabilityFreeCustomZoneRegime) {
        //     dto.availabilityFreeCustomZoneRegime = String(this.availabilityFreeCustomZoneRegime).toLowerCase() == 'yes' || 'да' ? true : false
        // }
        if (this.availabilityFreeCustomZoneRegime) {
            dto.availabilityFreeCustomZoneRegime =
                this.availabilityFreeCustomZoneRegime.value !== undefined
                    ? this.availabilityFreeCustomZoneRegime.value
                    : this.availabilityFreeCustomZoneRegime;
        } else {
            dto.availabilityFreeCustomZoneRegime = null;
        }
        if (this.residentCondition) {
            dto.residentCondition = this.residentCondition;
        }
        if (this.minInvestCost) {
            dto.minInvestCost = this.minInvestCost;
        }
        if (this.applicationForm) {
            dto.applicationForm = this.applicationForm;
        }
        if (this.geoType) {
            dto.geoType = this.geoType;
        }
        dto.taxes = this.taxes
            ? this.taxes.filter(
                  (item) =>
                      Object.values(item.name).some((n) => n) &&
                      Object.values(item.value).some((n) => n),
              )
            : [];
        return dto;
    }
}
