import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import TypeObjectClass from '../enums/typeObject';
import {
    CategoryDTOInterface,
    CategoryInterface,
} from '../global/interface/category';
import {
    AnyObjectsType,
    AnyPromisetype,
    ObjectEntityBusinessIncubatorsDTOInterface,
    ObjectEntityClusterDevelopmentDTOInterface,
    ObjectEntityInterface,
    ObjectEntityObjectDTOInterface,
    ObjectEntityPropertyDTOInterface,
    ObjectEntitySezDTOInterface,
    ObjectEntitySiteDTOInterface,
    ObjectEntityTariffDTOInterface,
    ObjectEntityTasedDTOInterface,
} from '../global/interface/objectEntity';
import {
    StateObjectDTOInterface,
    StateObjectInterface,
} from '../global/interface/stateObject';
import Category from '../models/category';
import utilService from '../services/utilService';
import StateObjectClass from './stateObject';

class ObjectEntityClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        isDefault: Boolean,
        remoteId: String,
        type: String,
        category: String,
        stateObject: String,
        address: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        title: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        photo: String,
        photos: Array,
        photoComments: Array,
        visualType: String,
        color: String,
        weight: String,
        coords: Array,
        sumInvestments: Number,
        layer: String,
        isInvestSupport: Boolean,
        owner: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        contact: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        phone: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        municipalArea: String,
        industry: String,
        landCategory: String,
        landTenure: String,
        typeOfOwnership: String,

        heating: Boolean,
        gas: Boolean,
        accessRoads: Boolean,
        separateEntry: Boolean,
        area: Number,
        status: String,
        cadastralNumber: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        typeArea: String,
        distanceToNN: Number,

        privileges: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        specialization: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        manufacturedProducts: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        workplacesCount: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        freeAreas: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        additionalInvestment: Number,

        residentsCount: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        expandability: Boolean,

        cadastralCost: Number,
        rentCost: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        hazardClass: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        communicationAndInternet: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        taxesField: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        territorialZones: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        restrictions: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        //Вид разрешенного использования (текстовое поле)
        specialPurpose: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        provisionTerms: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        distanceFromRoad: String,
        transportInfrastructureAvailability: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        heatSupply: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        gasSupply: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        powerSupply: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        waterSupply: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        waterDisposal: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        realEstateOnSite: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        dopInfo: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        createDate: {
            type: Date,
            default: Date.now,
        },

        site: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        directionActivity: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },

        taxes: [{
            name: {
                RUSSIAN: String,
                ENGLISH: String,
                JAPANESE: String,
                CHINESE: String,
                KOREAN: String,
            },
            value: {
                RUSSIAN: String,
                ENGLISH: String,
                JAPANESE: String,
                CHINESE: String,
                KOREAN: String,
            },
        }],

        features: [{
            name: {
                RUSSIAN: String,
                ENGLISH: String,
                JAPANESE: String,
                CHINESE: String,
                KOREAN: String,
            },
            value: {
                RUSSIAN: String,
                ENGLISH: String,
                JAPANESE: String,
                CHINESE: String,
                KOREAN: String,
            },
        }],

        externalCode: String,
        nearestCity: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        documents: [],
        validityYears: String,
        totalArea: Number,
        possibilityPurchasingObject: Boolean,
        industries: [],
        services: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        additionalServices: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        administrator: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        addressAdministrator: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        contactAdministrator: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        time: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        availabilityFreeCustomZoneRegime: Boolean,
        residentCondition: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        minInvestCost: Number,
        applicationForm: {
            RUSSIAN: String,
            ENGLISH: String,
            JAPANESE: String,
            CHINESE: String,
            KOREAN: String,
        },
        geoType: {},
        createDateObject: String
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model(
        'ObjectEntity',
        ObjectEntityClass.schema
    );

    static dto(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ):
        AnyPromisetype | AnyObjectsType {
        switch (entity.type) {
            case TypeObjectClass.enum.INVESTMENT_OBJECT:
                return ObjectEntityClass.dtoObject(entity, skipCategoryPopulate);
            case TypeObjectClass.enum.INVESTMENT_SITE:
                return ObjectEntityClass.dtoSite(entity, skipCategoryPopulate);
            case TypeObjectClass.enum.PROPERTY:
                return ObjectEntityClass.dtoProperty(entity, skipCategoryPopulate);
            case TypeObjectClass.enum.TASED:
                return ObjectEntityClass.dtoTased(entity, skipCategoryPopulate);
            case TypeObjectClass.enum.SEZ:
                return ObjectEntityClass.dtoSez(entity, skipCategoryPopulate);
            case TypeObjectClass.enum.TARIFF:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.TARIFF, skipCategoryPopulate);
            case TypeObjectClass.enum.MINERAL:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.MINERAL, skipCategoryPopulate);
            case TypeObjectClass.enum.ENGINEERING:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.ENGINEERING, skipCategoryPopulate);
            case TypeObjectClass.enum.BUSINESS_INCUBATORS:
                return ObjectEntityClass.dtoBusinessIncubators(entity, TypeObjectClass.enum.BUSINESS_INCUBATORS, skipCategoryPopulate)
            case TypeObjectClass.enum.CLUSTER_DEVELOPMENT:
                return ObjectEntityClass.dtoBusinessIncubators(entity, TypeObjectClass.enum.CLUSTER_DEVELOPMENT, skipCategoryPopulate)
            case TypeObjectClass.enum.ELECTRICITY_OBJECT:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.ELECTRICITY_OBJECT, skipCategoryPopulate);
            case TypeObjectClass.enum.RAILWAY:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.RAILWAY, skipCategoryPopulate);
            case TypeObjectClass.enum.TRANSPORT_INFRASTRUCRURE:
                return ObjectEntityClass.dtoTariff(entity, TypeObjectClass.enum.TRANSPORT_INFRASTRUCRURE, skipCategoryPopulate);
            default:
                return ObjectEntityClass.dtoObject(entity);
        }
    }

    static dtoObject(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ):
        | ObjectEntityObjectDTOInterface
        | Promise<ObjectEntityObjectDTOInterface> {
        let dto: ObjectEntityObjectDTOInterface = {
            id: entity._id,
            type: TypeObjectClass.enum.INVESTMENT_OBJECT,
            category: entity.category || null,
            stateObject: entity.stateObject,
            address: entity.address,
            title: entity.title,
            photo: entity.photo,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            sumInvestments: entity.sumInvestments,
            createDate: entity.createDate,
            dopInfo: entity.dopInfo,
            status: entity.status,
            photos: entity.photos,
            photoComments: entity.photoComments,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            expandability: entity.expandability ? entity.expandability : false,
            isInvestSupport: entity.isInvestSupport,

            privileges: entity.privileges,
            specialization: entity.specialization,
            manufacturedProducts: entity.manufacturedProducts,
            workplacesCount: entity.workplacesCount,
            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            freeAreas: entity.freeAreas,
            residentsCount: entity.residentsCount,
            realEstateOnSite: entity.realEstateOnSite,
            specialPurpose: entity.specialPurpose,
            provisionTerms: entity.provisionTerms,
            distanceFromRoad: entity.distanceFromRoad,
            transportInfrastructureAvailability:
                entity.transportInfrastructureAvailability,
            heatSupply: entity.heatSupply ? entity.heatSupply : null,
            gasSupply: entity.gasSupply ? entity.gasSupply : null,
            powerSupply: entity.powerSupply ? entity.powerSupply : null,
            waterSupply: entity.waterSupply ? entity.waterSupply : null,
            waterDisposal: entity.waterDisposal ? entity.waterDisposal : null,

            additionalInvestment: entity.additionalInvestment ? entity.additionalInvestment : null,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            })
            .then(() =>
                utilService.getEntityByIds<
                    StateObjectDTOInterface,
                    StateObjectInterface
                >(
                    entity.stateObject ? [entity.stateObject] : [],
                    StateObjectClass.model,
                    StateObjectClass.dto
                )
            )
            .then((res: StateObjectDTOInterface[]) => {
                if (res && res.length) {
                    dto.stateObject = res[0];
                }
                return dto;
            });
    }

    static dtoSite(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ): ObjectEntitySiteDTOInterface | Promise<ObjectEntitySiteDTOInterface> {
        let dto: ObjectEntitySiteDTOInterface = {
            id: entity._id,
            type: TypeObjectClass.enum.INVESTMENT_SITE,
            category: entity.category || null,
            address: entity.address,
            title: entity.title,
            photo: entity.photo,
            photos: entity.photos,
            photoComments: entity.photoComments,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            createDate: entity.createDate,
            status: entity.status,
            distanceToNN: entity.distanceToNN,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            expandability: entity.expandability ? entity.expandability : false,
            isInvestSupport: entity.isInvestSupport,

            privileges: entity.privileges,
            specialization: entity.specialization,
            manufacturedProducts: entity.manufacturedProducts,
            workplacesCount: entity.workplacesCount,
            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            freeAreas: entity.freeAreas,
            residentsCount: entity.residentsCount,
            realEstateOnSite: entity.realEstateOnSite,
            specialPurpose: entity.specialPurpose,
            provisionTerms: entity.provisionTerms,
            distanceFromRoad: entity.distanceFromRoad,
            transportInfrastructureAvailability:
                entity.transportInfrastructureAvailability,
            heatSupply: entity.heatSupply ? entity.heatSupply : null,
            gasSupply: entity.gasSupply ? entity.gasSupply : null,
            powerSupply: entity.powerSupply ? entity.powerSupply : null,
            waterSupply: entity.waterSupply ? entity.waterSupply : null,
            waterDisposal: entity.waterDisposal ? entity.waterDisposal : null,

            additionalInvestment: entity.additionalInvestment ? entity.additionalInvestment : null,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoTased(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ): ObjectEntityTasedDTOInterface | Promise<ObjectEntityTasedDTOInterface> {
        let dto: ObjectEntityTasedDTOInterface = {
            id: entity._id,
            type: TypeObjectClass.enum.TASED,
            category: entity.category || null,
            address: entity.address,
            title: entity.title,
            photo: entity.photo,
            photos: entity.photos,
            photoComments: entity.photoComments,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            createDate: entity.createDate,
            status: entity.status,
            distanceToNN: entity.distanceToNN,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            expandability: entity.expandability ? entity.expandability : false,
            isInvestSupport: entity.isInvestSupport,

            privileges: entity.privileges,
            specialization: entity.specialization,
            manufacturedProducts: entity.manufacturedProducts,
            workplacesCount: entity.workplacesCount,
            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            freeAreas: entity.freeAreas,
            residentsCount: entity.residentsCount,
            realEstateOnSite: entity.realEstateOnSite,
            specialPurpose: entity.specialPurpose,
            provisionTerms: entity.provisionTerms,
            distanceFromRoad: entity.distanceFromRoad,
            transportInfrastructureAvailability:
                entity.transportInfrastructureAvailability,
            heatSupply: entity.heatSupply ? entity.heatSupply : null,
            gasSupply: entity.gasSupply ? entity.gasSupply : null,
            powerSupply: entity.powerSupply ? entity.powerSupply : null,
            waterSupply: entity.waterSupply ? entity.waterSupply : null,
            waterDisposal: entity.waterDisposal ? entity.waterDisposal : null,

            features: entity.features ? entity.features : [],
            taxes: entity.taxes ? entity.taxes : [],
            site: entity.site ? entity.site : null,
            directionActivity: entity.directionActivity ? entity.directionActivity : null,

            additionalInvestment: entity.additionalInvestment ? entity.additionalInvestment : null,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoSez(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ): ObjectEntitySezDTOInterface | Promise<ObjectEntitySezDTOInterface> {
        let dto: ObjectEntitySezDTOInterface = {
            id: entity._id,
            type: TypeObjectClass.enum.SEZ,
            area: entity.area,
            category: entity.category || null,
            address: entity.address,
            title: entity.title,
            photo: entity.photo,
            photos: entity.photos,
            photoComments: entity.photoComments,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            createDate: entity.createDate,
            status: entity.status,
            distanceToNN: entity.distanceToNN,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            expandability: entity.expandability ? entity.expandability : false,
            isInvestSupport: entity.isInvestSupport,

            privileges: entity.privileges,
            specialization: entity.specialization,
            manufacturedProducts: entity.manufacturedProducts,
            workplacesCount: entity.workplacesCount,
            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            freeAreas: entity.freeAreas,
            residentsCount: entity.residentsCount,
            realEstateOnSite: entity.realEstateOnSite,
            specialPurpose: entity.specialPurpose,
            provisionTerms: entity.provisionTerms,
            distanceFromRoad: entity.distanceFromRoad,
            transportInfrastructureAvailability:
                entity.transportInfrastructureAvailability,
            heatSupply: entity.heatSupply ? entity.heatSupply : null,
            gasSupply: entity.gasSupply ? entity.gasSupply : null,
            powerSupply: entity.powerSupply ? entity.powerSupply : null,
            waterSupply: entity.waterSupply ? entity.waterSupply : null,
            waterDisposal: entity.waterDisposal ? entity.waterDisposal : null,

            features: entity.features ? entity.features : [],
            taxes: entity.taxes ? entity.taxes : [],
            site: entity.site ? entity.site : null,
            directionActivity: entity.directionActivity ? entity.directionActivity : null,

            additionalInvestment: entity.additionalInvestment ? entity.additionalInvestment : null,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoBusinessIncubators(
        entity: ObjectEntityInterface,
        type: string,
        skipCategoryPopulate: boolean = false
    ): ObjectEntityBusinessIncubatorsDTOInterface | Promise<ObjectEntityBusinessIncubatorsDTOInterface> {
        let dto: ObjectEntityBusinessIncubatorsDTOInterface = {
            id: entity._id,
            type: type,
            status: entity.status,
            isInvestSupport: entity.isInvestSupport,
            externalCode: entity.externalCode,
            category: entity.category || null,
            title: entity.title,
            municipalArea: entity.municipalArea,
            nearestCity: entity.nearestCity,
            residentsCount: entity.residentsCount,
            photos: entity.photos,
            documents: entity.documents,
            createDate: entity.createDate,
            createDateObject: entity.createDateObject,
            validityYears: entity.validityYears,
            totalArea: entity.totalArea,
            industry: entity.industry,
            area: entity.area,
            coords: entity.coords,
            rentCost: entity.rentCost,
            possibilityPurchasingObject: entity.possibilityPurchasingObject,
            industries: entity.industries,
            restrictions: entity.restrictions,
            services: entity.services,
            additionalServices: entity.additionalServices,
            administrator: entity.administrator,
            addressAdministrator: entity.addressAdministrator,
            contactAdministrator: entity.contactAdministrator,
            site: entity.site,
            time: entity.time,
            availabilityFreeCustomZoneRegime: entity.availabilityFreeCustomZoneRegime,
            residentCondition: entity.residentCondition,
            minInvestCost: entity.minInvestCost,
            applicationForm: entity.applicationForm,
            geoType: entity.geoType,
            taxes: entity.taxes,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoClusterDevelopment(
        entity: ObjectEntityInterface,
        type: string,
        skipCategoryPopulate: boolean = false
    ): ObjectEntityClusterDevelopmentDTOInterface | Promise<ObjectEntityClusterDevelopmentDTOInterface> {
        let dto: ObjectEntityClusterDevelopmentDTOInterface = {
            id: entity._id,
            type: type,
            status: entity.status,
            isInvestSupport: entity.isInvestSupport,
            externalCode: entity.externalCode,
            category: entity.category || null,
            title: entity.title,
            municipalArea: entity.municipalArea,
            nearestCity: entity.nearestCity,
            residentsCount: entity.residentsCount,
            photos: entity.photos,
            documents: entity.documents,
            createDate: entity.createDate,
            createDateObject: entity.createDateObject,
            validityYears: entity.validityYears,
            totalArea: entity.totalArea,
            industry: entity.industry,
            area: entity.area,
            coords: entity.coords,
            rentCost: entity.rentCost,
            possibilityPurchasingObject: entity.possibilityPurchasingObject,
            industries: entity.industries,
            restrictions: entity.restrictions,
            services: entity.services,
            additionalServices: entity.additionalServices,
            administrator: entity.administrator,
            addressAdministrator: entity.addressAdministrator,
            contactAdministrator: entity.contactAdministrator,
            site: entity.site,
            time: entity.time,
            availabilityFreeCustomZoneRegime: entity.availabilityFreeCustomZoneRegime,
            residentCondition: entity.residentCondition,
            minInvestCost: entity.minInvestCost,
            applicationForm: entity.applicationForm,
            geoType: entity.geoType,
            taxes: entity.taxes,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoTariff(
        entity: ObjectEntityInterface,
        type: string,
        skipCategoryPopulate: boolean = false
    ): ObjectEntityTariffDTOInterface | Promise<ObjectEntityTariffDTOInterface> {
        let dto: ObjectEntityTariffDTOInterface = {
            id: entity._id,
            type: type,
            category: entity.category || null,
            address: entity.address,
            title: entity.title,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            createDate: entity.createDate,
            status: entity.status,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            photos: entity.photos,
            photoComments: entity.photoComments,
            isInvestSupport: entity.isInvestSupport,

            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            layer: entity.layer,

            features: entity.features
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }

    static dtoProperty(
        entity: ObjectEntityInterface,
        skipCategoryPopulate: boolean = false
    ):
        | ObjectEntityPropertyDTOInterface
        | Promise<ObjectEntityPropertyDTOInterface> {
        let dto: ObjectEntityPropertyDTOInterface = {
            id: entity._id,
            type: TypeObjectClass.enum.PROPERTY,
            category: entity.category || null,
            address: entity.address,
            title: entity.title,
            owner: entity.owner ? entity.owner : null,
            contact: entity.contact ? entity.contact : null,
            phone: entity.phone ? entity.phone : null,
            accessRoads: entity.accessRoads ? entity.accessRoads : false,
            separateEntry: entity.separateEntry ? entity.separateEntry : false,
            photos: entity.photos,
            photoComments: entity.photoComments,
            typeOfOwnership: entity.typeOfOwnership
                ? entity.typeOfOwnership
                : null,
            visualType: entity.visualType,
            color: entity.color,
            weight: entity.weight,
            coords: entity.coords,
            createDate: entity.createDate,
            status: entity.status,
            area: entity.area,
            photo: entity.photo,
            dopInfo: entity.dopInfo,
            typeArea: entity.typeArea,
            cadastralNumber: entity.cadastralNumber,
            distanceToNN: entity.distanceToNN,
            municipalArea: entity.municipalArea,
            industry: entity.industry,
            expandability: entity.expandability ? entity.expandability : false,
            isInvestSupport: entity.isInvestSupport,

            privileges: entity.privileges,
            specialization: entity.specialization,
            manufacturedProducts: entity.manufacturedProducts,
            workplacesCount: entity.workplacesCount,
            landCategory: entity.landCategory,
            landTenure: entity.landTenure,
            freeAreas: entity.freeAreas,
            residentsCount: entity.residentsCount,
            realEstateOnSite: entity.realEstateOnSite,
            specialPurpose: entity.specialPurpose,
            provisionTerms: entity.provisionTerms,
            distanceFromRoad: entity.distanceFromRoad,
            transportInfrastructureAvailability:
                entity.transportInfrastructureAvailability,
            heatSupply: entity.heatSupply ? entity.heatSupply : null,
            gasSupply: entity.gasSupply ? entity.gasSupply : null,
            powerSupply: entity.powerSupply ? entity.powerSupply : null,
            waterSupply: entity.waterSupply ? entity.waterSupply : null,
            waterDisposal: entity.waterDisposal ? entity.waterDisposal : null,

            additionalInvestment: entity.additionalInvestment ? entity.additionalInvestment : null,

            cadastralCost: entity.cadastralCost ? entity.cadastralCost : null,
            rentCost: entity.rentCost ? entity.rentCost : null,
            hazardClass: entity.hazardClass ? entity.hazardClass : null,
            restrictions: entity.restrictions ? entity.restrictions : null,
            communicationAndInternet: entity.communicationAndInternet ? entity.communicationAndInternet : null,
            taxesField: entity.taxesField ? entity.taxesField : null,
            territorialZones: entity.territorialZones ? entity.territorialZones : null,
        };

        if (skipCategoryPopulate) return dto;
        return utilService
            .getEntityByIds<CategoryDTOInterface, CategoryInterface>(
                entity.category ? [entity.category] : [],
                Category.model,
                Category.minDto
            )
            .then((res: CategoryDTOInterface[]) => {
                if (res && res.length) {
                    dto.category = res[0];
                }
                return dto;
            });
    }
}

export default ObjectEntityClass;
