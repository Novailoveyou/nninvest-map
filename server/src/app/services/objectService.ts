
/*eslint no-magic-numbers: [2, { "ignore": [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] }]*/

import * as parse from 'csv-parse';
import * as core from 'express-serve-static-core';
import * as fs from 'fs';
import LanguageEntityClass from '../enums/language';
import STATUS_OBJECT from '../enums/statusObject';
import TypeObjectClass from '../enums/typeObject';
import TypeOfOwnershipClass from '../enums/typeOfOwnership';
import VisualTypeObject from '../enums/visualTypeObject';
import { CreateObjectPropertiesInterface } from '../global/interface/createObjectProperties';
import { ObjectEntityInterface, ObjectEntityObjectDTOInterface, ObjectEntityPropertyDTOInterface, ObjectEntitySezDTOInterface, ObjectEntitySiteDTOInterface, ObjectEntityTasedDTOInterface } from '../global/interface/objectEntity';
import { UserInterface } from '../global/interface/user';
import ObjectEntity from '../models/objectEntity';
import utilService from '../services/utilService';

class ObjectService {
    /**
     * Импортируем данные из файла
     */
    static importObjectFromFile() {
        return new Promise((resolve, reject) => {
            // ObjectEntity.model.remove({ isDefault: true }, (err: any) => {
            //     if (err) {
            //         return reject(err);
            //     }
            let url: string = 'data/import.csv';
            let parser = parse({ delimiter: ';' }, (er: any, data: any[]) => {
                let newObjects: ObjectEntityInterface[] = [];
                data.forEach((item: any) => {
                    const remoteId = utilService.parseStringFromCSV(item[0]);
                    const address = utilService.parseStringFromCSV(item[7]);
                    const title = utilService.parseStringFromCSV(item[2]);
                    const link = utilService.parseStringFromCSV(item[23]);
                    const stateObject = utilService.parseStringFromCSV(item[5]);
                    const longitude = utilService.parseStringFromCSV(item[8]);
                    const latitude = utilService.parseStringFromCSV(item[9]);
                    const typeOfOwnership = utilService.parseStringFromCSV(item[25]);
                    const owner = utilService.parseStringFromCSV(item[26]);
                    const contact = utilService.parseStringFromCSV(item[27]);
                    const phone = utilService.parseStringFromCSV(item[28]);
                    const area = utilService.parseStringFromCSV(item[29]);
                    newObjects.push(Object.assign(new ObjectEntity.model(), {
                        isDefault: true,
                        remoteId: remoteId ? remoteId : null,
                        type: utilService.parseStringFromCSV(item[24]) === '0' ? TypeObjectClass.enum.INVESTMENT_OBJECT : (utilService.parseStringFromCSV(item[24]) === '1' ? TypeObjectClass.enum.INVESTMENT_SITE : TypeObjectClass.enum.PROPERTY),
                        typeOfOwnership: typeOfOwnership ? (typeOfOwnership === '0' ? TypeOfOwnershipClass.enum.MUNICIPAL : (typeOfOwnership === '1' ? TypeOfOwnershipClass.enum.REGIONAL : TypeOfOwnershipClass.enum.FEDERAL)) : null,
                        category: utilService.parseStringFromCSV(item[1]),
                        stateObject: stateObject ? stateObject : null,
                        area: area ? area : null,
                        address: {
                            RUSSIAN: address ? address : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        title: {
                            RUSSIAN: title ? title : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        link: {
                            RUSSIAN: link ? link : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        owner: {
                            RUSSIAN: owner ? owner : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        contact: {
                            RUSSIAN: contact ? contact : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        phone: {
                            RUSSIAN: phone ? phone : '',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        photo: utilService.parseStringFromCSV(item[22]),
                        sumInvestments: utilService.parseStringFromCSV(item[24]) === '0' ? utilService.parseStringFromCSV(item[10].replace(",", ".")) : null,
                        coords: [
                            [
                                {
                                    longitude: longitude ? longitude : '0',
                                    latitude: latitude ? latitude : '0',
                                },
                            ],
                        ],
                        visualType: VisualTypeObject.enum.POINT,
                        color: null,
                        weight: null,
                        status: STATUS_OBJECT.enum.ACTIVE,
                        cadastralNumber: null,
                    }));
                });
                newObjects.forEach((item: ObjectEntityInterface, index: number) => {
                    ObjectEntity.model.remove({ remoteId: item.remoteId }, (err: any) => {
                        if (err) {
                            return reject(err);
                        }
                        item.save((error: any) => {
                            if (error) {
                                return reject(error);
                            }
                            if (index === newObjects.length - 1) {
                                return resolve(true);
                            }
                        });
                    });
                });
            });
            fs.createReadStream(url)
                .pipe(parser);
            // });
        });
    }

    static isValidRequestParamsForUpdate = (requestBody: any): boolean => {
        console.log('type', requestBody.type);
        if (!requestBody.type) {
            return false;
        }

        console.log(requestBody.type);

        switch (requestBody.type) {
            case TypeObjectClass.enum.INVESTMENT_OBJECT:
                return ObjectService.isValidRequestParamsForUpdateForObject(requestBody);
            case TypeObjectClass.enum.INVESTMENT_SITE:
                return ObjectService.isValidRequestParamsForUpdateForSite(requestBody);
            case TypeObjectClass.enum.PROPERTY:
                return ObjectService.isValidRequestParamsForUpdateForProperty(requestBody);
            case TypeObjectClass.enum.TASED:
                return ObjectService.isValidRequestParamsForUpdateForTased(requestBody);
            case TypeObjectClass.enum.SEZ:
                return ObjectService.isValidRequestParamsForUpdateForSez(requestBody);
            case TypeObjectClass.enum.TARIFF:
            case TypeObjectClass.enum.MINERAL:
            case TypeObjectClass.enum.ENGINEERING:
            case TypeObjectClass.enum.ELECTRICITY_OBJECT:
            case TypeObjectClass.enum.RAILWAY:
            case TypeObjectClass.enum.TRANSPORT_INFRASTRUCRURE:
                return ObjectService.isValidRequestParamsForUpdateForTariff(requestBody);
            case TypeObjectClass.enum.BUSINESS_INCUBATORS:
                return ObjectService.isValidRequestParamsForUpdateForBusinessIncubators(requestBody);
            case TypeObjectClass.enum.CLUSTER_DEVELOPMENT:
                return ObjectService.isValidRequestParamsForUpdateForClusterDevelopment(requestBody);
            default:
                return ObjectService.isValidRequestParamsForUpdateForObject(requestBody);
        }
    }

    static isValidRequestParamsForUpdateForObject = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.stateObjectId &&
            !!requestBody.address &&
            !!requestBody.address[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForBusinessIncubators = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForClusterDevelopment = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForTariff = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForTased = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForSez = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForSite = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.address &&
            !!requestBody.address[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            // !!requestBody.link &&
            // !!requestBody.link[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length;
    }

    static isValidRequestParamsForUpdateForProperty = (requestBody: any): boolean => {
        return !!requestBody.categoryId &&
            !!requestBody.address &&
            !!requestBody.address[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.title &&
            !!requestBody.title[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.visualType &&
            !!requestBody.coords &&
            !!requestBody.coords.length &&
            !!requestBody.owner &&
            !!requestBody.owner[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.contact &&
            !!requestBody.contact[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.area &&
            !!requestBody.area &&
            !!requestBody.typeArea &&
            !!requestBody.phone &&
            !!requestBody.phone[LanguageEntityClass.DEFAULT_LANGUAGE] &&
            !!requestBody.typeOfOwnership
    }

    /**
     * Экшен по созданию объекта
     * @param {*} res
     * @param {*} user
     * @param {*} title
     * @param {*} categoryId
     * @param {*} businessStatus
     * @param {*} amountFinancing
     * @param {*} type
     * @param {*} color
     * @param {*} weight
     */
    static createObjectEntityAction = (res: core.Response, user: UserInterface, props: CreateObjectPropertiesInterface, upload = false) => {
        let properties: CreateObjectPropertiesInterface = {
            remoteId: user.id,
            type: props.type,
            title: props.title,
            address: props.address,
            visualType: props.visualType,
            category: props.category,
            coords: props.coords,
        };
        if (props.stateObject) {
            properties.stateObject = props.stateObject;
        }
        if (props.photo) {
            properties.photo = props.photo;
        }

        if (props.photos) {
            properties.photos = props.photos;
        }
        if (props.photoComments) {
            properties.photoComments = props.photoComments;
        }

        if (props.sumInvestments) {
            properties.sumInvestments = props.sumInvestments;
        }
        if (props.owner) {
            properties.owner = props.owner;
        }
        if (props.contact) {
            properties.contact = props.contact;
        }
        if (props.phone) {
            properties.phone = props.phone;
        }
        if (props.area) {
            properties.area = props.area;
        }
        if (props.cadastralNumber) {
            properties.cadastralNumber = props.cadastralNumber;
        }
        if (props.dopInfo) {
            properties.dopInfo = props.dopInfo;
        }
        if (props.typeArea) {
            properties.typeArea = props.typeArea;
        }
        if (props.distanceToNN != null) {
            properties.distanceToNN = props.distanceToNN;
        }
        if (props.municipalArea != null) {
            properties.municipalArea = props.municipalArea;
        }
        if (props.industry != null) {
            properties.industry = props.industry;
        }
        console.log("staticcreateObjectEntityAction -> props.distanceFromRoad", props.distanceFromRoad)
        if (props.distanceFromRoad != null) {
            properties.distanceFromRoad = props.distanceFromRoad;
        }
        if (props.additionalInvestment != null) {
            properties.additionalInvestment = props.additionalInvestment;
        }

        properties.accessRoads = !!props.accessRoads;
        properties.separateEntry = !!props.separateEntry;

        if (props.heatSupply != null) {
            properties.heatSupply = props.heatSupply;
        }
        if (props.gasSupply != null) {
            properties.gasSupply = props.gasSupply;
        }
        if (props.powerSupply != null) {
            properties.powerSupply = props.powerSupply;
        }
        if (props.waterDisposal != null) {
            properties.waterDisposal = props.waterDisposal;
        }
        if (props.waterSupply != null) {
            properties.waterSupply = props.waterSupply;
        }

        properties.expandability = !!props.expandability;

        properties.isInvestSupport = !!props.isInvestSupport;

        if (props.privileges != null) {
            properties.privileges = props.privileges;
        }
        if (props.provisionTerms != null) {
            properties.provisionTerms = props.provisionTerms;
        }
        if (props.transportInfrastructureAvailability != null) {
            properties.transportInfrastructureAvailability = props.transportInfrastructureAvailability;
        }
        if (props.residentsCount != null) {
            properties.residentsCount = props.residentsCount;
        }
        if (props.realEstateOnSite != null) {
            properties.realEstateOnSite = props.realEstateOnSite;
        }
        if (props.freeAreas != null) {
            properties.freeAreas = props.freeAreas;
        }
        if (props.specialPurpose != null) {
            properties.specialPurpose = props.specialPurpose;
        }
        // if (props.landTenure != null) {
        //     properties.landTenure = props.landTenure;
        // }
        // if (props.landCategory != null) {
        //     properties.landCategory = props.landCategory;
        // }
        properties.landTenure = props.landTenure;
        properties.landCategory = props.landCategory;

        if (props.typeOfOwnership) {
            properties.typeOfOwnership = props.typeOfOwnership;
        }
        if (props.color) {
            properties.color = props.color;
        }
        if (props.weight) {
            properties.weight = props.weight;
        }

        if (props.taxes) {
            properties.taxes = props.taxes;
        }

        if (props.features) {
            properties.features = props.features;
        }

        if (props.site) {
            properties.site = props.site;
        }
        if (props.directionActivity) {
            properties.directionActivity = props.directionActivity;
        }

        properties.cadastralCost = props.cadastralCost;
        if (props.rentCost) {
            properties.rentCost = props.rentCost;
        }

        if (props.hazardClass) {
            properties.hazardClass = props.hazardClass;
        }
        if (props.communicationAndInternet) {
            properties.communicationAndInternet = props.communicationAndInternet;
        }
        if (props.taxesField) {
            properties.taxesField = props.taxesField;
        }
        if (props.territorialZones) {
            properties.territorialZones = props.territorialZones;
        }

        if (props.restrictions) {
            properties.restrictions = props.restrictions;
        }

        if (props.externalCode) {
            properties.externalCode = props.externalCode;
        }
        if (props.createDate) {
            properties.createDate = props.createDate;
        }
        if (props.createDateObject) {
            properties.createDateObject = props.createDateObject;
        }
        if (props.nearestCity) {
            properties.nearestCity = props.nearestCity;
        }
        if (props.documents) {
            properties.documents = props.documents;
        }
        if (props.validityYears) {
            properties.validityYears = props.validityYears;
        }
        if (props.totalArea) {
            properties.totalArea = props.totalArea;
        }
            properties.possibilityPurchasingObject = !!props.possibilityPurchasingObject;
        if (props.industries) {
            properties.industries = props.industries;
        }
        if (props.services) {
            properties.services = props.services;
        }
        if (props.additionalServices) {
            properties.additionalServices = props.additionalServices;
        }
        if (props.administrator) {
            properties.administrator = props.administrator;
        }
        if (props.addressAdministrator) {
            properties.addressAdministrator = props.addressAdministrator;
        }
        if (props.contactAdministrator) {
            properties.contactAdministrator = props.contactAdministrator;
        }
        if (props.time) {
            properties.time = props.time;
        }
            properties.availabilityFreeCustomZoneRegime = !!props.availabilityFreeCustomZoneRegime;
        if (props.residentCondition) {
            properties.residentCondition = props.residentCondition;
        }
        if (props.minInvestCost) {
            properties.minInvestCost = props.minInvestCost;
        }
        if (props.applicationForm) {
            properties.applicationForm = props.applicationForm;
        }
        if (props.geoType) {
            properties.geoType = props.geoType;
        }
        if (props.layer != null) {
            properties.layer = props.layer;
        }

        properties.status = STATUS_OBJECT.enum.DRAFT;

        let objectEntity = Object.assign(new ObjectEntity.model({}), properties);
        objectEntity.save((err: any, objectEntitySave: ObjectEntityInterface) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            return utilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface |
                ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface |
                ObjectEntityTasedDTOInterface | ObjectEntitySezDTOInterface, ObjectEntityInterface>(objectEntitySave, ObjectEntity.dto)
                .then((item: ObjectEntityObjectDTOInterface |
                    ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface |
                    ObjectEntityTasedDTOInterface | ObjectEntitySezDTOInterface) => {
                    if (upload === true) {
                        return;
                    }
                    console.log('234234')
                    return res.send(item);
                });
        });
    };

    /**
     * Экшен по обновлению объекта
     * @param {*} res
     * @param {*} title
     * @param {*} categoryId
     * @param {*} businessStatus
     * @param {*} amountFinancing
     * @param {*} type
     * @param {*} coords
     * @param {*} color
     * @param {*} weight
     */
    static updateObjectEntityAction = (res: core.Response, objectEntity: ObjectEntityInterface, props: CreateObjectPropertiesInterface, upload = false) => {
        objectEntity.type = props.type;
        if (props.title) {
            objectEntity.title = props.title;
        }
        if (props.address) {
            objectEntity.address = props.address;
        }
        if (props.owner) {
            objectEntity.owner = props.owner;
        }
        if (props.contact) {
            objectEntity.contact = props.contact;
        }
        if (props.phone) {
            objectEntity.phone = props.phone;
        }
        if (props.area) {
            objectEntity.area = props.area;
        }
        if (props.cadastralNumber) {
            objectEntity.cadastralNumber = props.cadastralNumber;
        }
        if (props.dopInfo) {
            objectEntity.dopInfo = props.dopInfo;
        }
        if (props.typeArea) {
            objectEntity.typeArea = props.typeArea;
        }
        if (props.distanceToNN != null) {
            objectEntity.distanceToNN = props.distanceToNN;
        }

        if (props.additionalInvestment != null) {
            objectEntity.additionalInvestment = props.additionalInvestment;
        }

        if (props.municipalArea != null) {
            objectEntity.municipalArea = props.municipalArea;
        }
        if (props.industry != null) {
            objectEntity.industry = props.industry;
        }
        objectEntity.photo = props.photo;
        if (props.photos) {
            objectEntity.photos = props.photos;
        }
        if (props.photoComments) {
            objectEntity.photoComments = props.photoComments;
        }
        if (props.createDateObject) {
            objectEntity.createDateObject = props.createDateObject;
        }

        objectEntity.visualType = props.visualType;
        objectEntity.category = props.category;
        objectEntity.stateObject = props.stateObject;
        objectEntity.sumInvestments = props.sumInvestments;
        objectEntity.typeOfOwnership = props.typeOfOwnership;
        objectEntity.accessRoads = !!props.accessRoads;
        objectEntity.separateEntry = !!props.separateEntry;
        objectEntity.color = props.color;
        objectEntity.weight = props.weight;
        objectEntity.status = props.status;
        objectEntity.coords = props.coords;

        console.log("staticupdateObjectEntityAction -> props.distanceFromRoad", props.distanceFromRoad)
        if (props.distanceFromRoad != null) {
            objectEntity.distanceFromRoad = props.distanceFromRoad;
        }

        objectEntity.accessRoads = !!props.accessRoads;
        objectEntity.separateEntry = !!props.separateEntry;

        if (props.heatSupply != null) {
            objectEntity.heatSupply = props.heatSupply;
        }
        if (props.gasSupply != null) {
            objectEntity.gasSupply = props.gasSupply;
        }
        if (props.powerSupply != null) {
            objectEntity.powerSupply = props.powerSupply;
        }
        if (props.waterDisposal != null) {
            objectEntity.waterDisposal = props.waterDisposal;
        }
        if (props.waterSupply != null) {
            objectEntity.waterSupply = props.waterSupply;
        }
        objectEntity.expandability = !!props.expandability;

        objectEntity.isInvestSupport = !!props.isInvestSupport;

        if (props.privileges != null) {
            objectEntity.privileges = props.privileges;
        }
        if (props.provisionTerms != null) {
            objectEntity.provisionTerms = props.provisionTerms;
        }
        if (props.transportInfrastructureAvailability != null) {
            objectEntity.transportInfrastructureAvailability = props.transportInfrastructureAvailability;
        }
        if (props.residentsCount != null) {
            objectEntity.residentsCount = props.residentsCount;
        }
        if (props.realEstateOnSite != null) {
            objectEntity.realEstateOnSite = props.realEstateOnSite;
        }
        if (props.freeAreas != null) {
            objectEntity.freeAreas = props.freeAreas;
        }
        if (props.specialPurpose != null) {
            objectEntity.specialPurpose = props.specialPurpose;
        }

        objectEntity.landTenure = props.landTenure;
        objectEntity.landCategory = props.landCategory;

        if (props.taxes) {
            objectEntity.taxes = props.taxes;
        }

        if (props.features) {
            objectEntity.features = props.features;
        }

        if (props.site) {
            objectEntity.site = props.site;
        }
        if (props.directionActivity) {
            objectEntity.directionActivity = props.directionActivity;
        }

        objectEntity.cadastralCost = props.cadastralCost;
        if (props.rentCost) {
            objectEntity.rentCost = props.rentCost;
        }
        if (props.hazardClass) {
            objectEntity.hazardClass = props.hazardClass;
        }
        if (props.communicationAndInternet) {
            objectEntity.communicationAndInternet = props.communicationAndInternet;
        }
        if (props.taxesField) {
            objectEntity.taxesField = props.taxesField;
        }
        if (props.territorialZones) {
            objectEntity.territorialZones = props.territorialZones;
        }

        if (props.restrictions) {
            objectEntity.restrictions = props.restrictions;
        }

        if (props.externalCode) {
            objectEntity.externalCode = props.externalCode;
        }
        if (props.nearestCity) {
            objectEntity.nearestCity = props.nearestCity;
        }
        if (props.documents) {
            objectEntity.documents = props.documents;
        }
        if (props.validityYears) {
            objectEntity.validityYears = props.validityYears;
        }
        if (props.totalArea) {
            objectEntity.totalArea = props.totalArea;
        }
            objectEntity.possibilityPurchasingObject = !!props.possibilityPurchasingObject;
        if (props.industries) {
            objectEntity.industries = props.industries;
        }
        if (props.services) {
            objectEntity.services = props.services;
        }
        if (props.additionalServices) {
            objectEntity.additionalServices = props.additionalServices;
        }
        if (props.administrator) {
            objectEntity.administrator = props.administrator;
        }
        if (props.addressAdministrator) {
            objectEntity.addressAdministrator = props.addressAdministrator;
        }
        if (props.contactAdministrator) {
            objectEntity.contactAdministrator = props.contactAdministrator;
        }
        if (props.time) {
            objectEntity.time = props.time;
        }
            objectEntity.availabilityFreeCustomZoneRegime = !!props.availabilityFreeCustomZoneRegime;
        if (props.residentCondition) {
            objectEntity.residentCondition = props.residentCondition;
        }
        if (props.minInvestCost) {
            objectEntity.minInvestCost = props.minInvestCost;
        }
        if (props.applicationForm) {
            objectEntity.applicationForm = props.applicationForm;
        }
        if (props.geoType) {
            objectEntity.geoType = props.geoType;
        }
        if (props.layer != null) {
            objectEntity.layer = props.layer;
        }

        objectEntity.save((err: any, objectEntitySave: ObjectEntityInterface) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            return utilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface |
                ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface |
                ObjectEntityTasedDTOInterface | ObjectEntitySezDTOInterface, ObjectEntityInterface>(objectEntitySave, ObjectEntity.dto)
                .then((item: ObjectEntityObjectDTOInterface |
                    ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface |
                    ObjectEntityTasedDTOInterface | ObjectEntitySezDTOInterface) => {
                    if (upload === true) {
                        return;
                    }
                    console.log('234234')
                    return res.send(item);
                });
        });
    };

    /**
   * Экшен по созданию объекта
   * @param {*} res
   * @param {*} user
   * @param {*} title
   * @param {*} categoryId
   * @param {*} businessStatus
   * @param {*} amountFinancing
   * @param {*} type
   * @param {*} color
   * @param {*} weight
   */
    static createObjectEntityActionForUpload = (res: core.Response, user: UserInterface, props: CreateObjectPropertiesInterface) => {
        let properties: CreateObjectPropertiesInterface = {
            remoteId: user.id,
            type: props.type,
            title: props.title,
            address: props.address,
            visualType: props.visualType,
            category: props.category,
            coords: props.coords,
        };
        if (props.stateObject) {
            properties.stateObject = props.stateObject;
        }
        if (props.photo) {
            properties.photo = props.photo;
        }

        if (props.photos) {
            properties.photos = props.photos;
        }
        if (props.photoComments) {
            properties.photoComments = props.photoComments;
        }

        if (props.sumInvestments) {
            properties.sumInvestments = props.sumInvestments;
        }
        if (props.owner) {
            properties.owner = props.owner;
        }
        if (props.contact) {
            properties.contact = props.contact;
        }
        if (props.phone) {
            properties.phone = props.phone;
        }
        if (props.area) {
            properties.area = props.area;
        }
        if (props.cadastralNumber) {
            properties.cadastralNumber = props.cadastralNumber;
        }
        if (props.dopInfo) {
            properties.dopInfo = props.dopInfo;
        }
        if (props.typeArea) {
            properties.typeArea = props.typeArea;
        }
        if (props.distanceToNN != null) {
            properties.distanceToNN = props.distanceToNN;
        }
        if (props.municipalArea != null) {
            properties.municipalArea = props.municipalArea;
        }
        if (props.industry != null) {
            properties.industry = props.industry;
        }
        if (props.distanceFromRoad != null) {
            properties.distanceFromRoad = props.distanceFromRoad;
        }
        if (props.additionalInvestment != null) {
            properties.additionalInvestment = props.additionalInvestment;
        }

        properties.accessRoads = !!props.accessRoads;
        properties.separateEntry = !!props.separateEntry;

        if (props.heatSupply != null) {
            properties.heatSupply = props.heatSupply;
        }
        if (props.gasSupply != null) {
            properties.gasSupply = props.gasSupply;
        }
        if (props.powerSupply != null) {
            properties.powerSupply = props.powerSupply;
        }
        if (props.waterDisposal != null) {
            properties.waterDisposal = props.waterDisposal;
        }
        if (props.waterSupply != null) {
            properties.waterSupply = props.waterSupply;
        }
        if (props.createDateObject) {
            properties.createDateObject = props.createDateObject;
        }

        properties.expandability = !!props.expandability;

        properties.isInvestSupport = !!props.isInvestSupport;

        if (props.privileges != null) {
            properties.privileges = props.privileges;
        }
        if (props.provisionTerms != null) {
            properties.provisionTerms = props.provisionTerms;
        }
        if (props.transportInfrastructureAvailability != null) {
            properties.transportInfrastructureAvailability = props.transportInfrastructureAvailability;
        }
        if (props.residentsCount != null) {
            properties.residentsCount = props.residentsCount;
        }
        if (props.realEstateOnSite != null) {
            properties.realEstateOnSite = props.realEstateOnSite;
        }
        if (props.freeAreas != null) {
            properties.freeAreas = props.freeAreas;
        }
        if (props.specialPurpose != null) {
            properties.specialPurpose = props.specialPurpose;
        }
        // if (props.landTenure != null) {
        //     properties.landTenure = props.landTenure;
        // }
        // if (props.landCategory != null) {
        //     properties.landCategory = props.landCategory;
        // }
        properties.landTenure = props.landTenure;
        properties.landCategory = props.landCategory;

        if (props.typeOfOwnership) {
            properties.typeOfOwnership = props.typeOfOwnership;
        }
        if (props.color) {
            properties.color = props.color;
        }
        if (props.weight) {
            properties.weight = props.weight;
        }

        if (props.externalCode) {
            properties.externalCode = props.externalCode;
        }
        if (props.nearestCity) {
            properties.nearestCity = props.nearestCity;
        }
        if (props.documents) {
            properties.documents = props.documents;
        }
        if (props.validityYears) {
            properties.validityYears = props.validityYears;
        }
        if (props.totalArea) {
            properties.totalArea = props.totalArea;
        }
            properties.possibilityPurchasingObject = !!props.possibilityPurchasingObject;
        if (props.industries) {
            properties.industries = props.industries;
        }
        if (props.services) {
            properties.services = props.services;
        }
        if (props.additionalServices) {
            properties.additionalServices = props.additionalServices;
        }
        if (props.administrator) {
            properties.administrator = props.administrator;
        }
        if (props.addressAdministrator) {
            properties.addressAdministrator = props.addressAdministrator;
        }
        if (props.contactAdministrator) {
            properties.contactAdministrator = props.contactAdministrator;
        }
        if (props.time) {
            properties.time = props.time;
        }
            properties.availabilityFreeCustomZoneRegime = !!props.availabilityFreeCustomZoneRegime;
        if (props.residentCondition) {
            properties.residentCondition = props.residentCondition;
        }
        if (props.minInvestCost) {
            properties.minInvestCost = props.minInvestCost;
        }
        if (props.applicationForm) {
            properties.applicationForm = props.applicationForm;
        }
        if (props.geoType) {
            properties.geoType = props.geoType;
        }
        if (props.layer != null) {
            properties.layer = props.layer;
        }

        properties.status = STATUS_OBJECT.enum.DRAFT;
        console.log("staticcreateObjectEntityActionForUpload -> properties", properties)

        let objectEntity = Object.assign(new ObjectEntity.model({}), properties);
        objectEntity.save((err: any, objectEntitySave: ObjectEntityInterface) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            // console.log("staticupdateObjectEntityAction -> upload", upload)
            return utilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface, ObjectEntityInterface>(objectEntitySave, ObjectEntity.dto)
                .then((item: ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface) => {
                    // console.log("staticupdateObjectEntityAction -> upload", upload)
                    return item;
                });
        });
    };

    /**
     * Экшен по обновлению объекта
     * @param {*} res
     * @param {*} title
     * @param {*} categoryId
     * @param {*} businessStatus
     * @param {*} amountFinancing
     * @param {*} type
     * @param {*} coords
     * @param {*} color
     * @param {*} weight
     */
    static updateObjectEntityActionForUpload = (res: core.Response, objectEntity: ObjectEntityInterface, props: CreateObjectPropertiesInterface) => {
        objectEntity.type = props.type;
        if (props.title) {
            objectEntity.title = props.title;
        }
        if (props.address) {
            objectEntity.address = props.address;
        }
        if (props.owner) {
            objectEntity.owner = props.owner;
        }
        if (props.contact) {
            objectEntity.contact = props.contact;
        }
        if (props.phone) {
            objectEntity.phone = props.phone;
        }
        if (props.area) {
            objectEntity.area = props.area;
        }
        if (props.cadastralNumber) {
            objectEntity.cadastralNumber = props.cadastralNumber;
        }
        if (props.dopInfo) {
            objectEntity.dopInfo = props.dopInfo;
        }
        if (props.typeArea) {
            objectEntity.typeArea = props.typeArea;
        }
        if (props.distanceToNN != null) {
            objectEntity.distanceToNN = props.distanceToNN;
        }

        if (props.additionalInvestment != null) {
            objectEntity.additionalInvestment = props.additionalInvestment;
        }

        if (props.municipalArea != null) {
            objectEntity.municipalArea = props.municipalArea;
        }
        if (props.industry != null) {
            objectEntity.industry = props.industry;
        }
        objectEntity.photo = props.photo;
        if (props.photos) {
            objectEntity.photos = props.photos;
        }
        if (props.photoComments) {
            objectEntity.photoComments = props.photoComments;
        }
        if (props.createDateObject) {
            objectEntity.createDateObject = props.createDateObject;
        }

        objectEntity.visualType = props.visualType;
        objectEntity.category = props.category;
        objectEntity.stateObject = props.stateObject;
        objectEntity.sumInvestments = props.sumInvestments;
        objectEntity.typeOfOwnership = props.typeOfOwnership;
        objectEntity.accessRoads = !!props.accessRoads;
        objectEntity.separateEntry = !!props.separateEntry;
        objectEntity.color = props.color;
        objectEntity.weight = props.weight;
        objectEntity.status = props.status;
        objectEntity.coords = props.coords;

        if (props.distanceFromRoad != null) {
            objectEntity.distanceFromRoad = props.distanceFromRoad;
        }

        objectEntity.accessRoads = !!props.accessRoads;
        objectEntity.separateEntry = !!props.separateEntry;

        if (props.heatSupply != null) {
            objectEntity.heatSupply = props.heatSupply;
        }
        if (props.gasSupply != null) {
            objectEntity.gasSupply = props.gasSupply;
        }
        if (props.powerSupply != null) {
            objectEntity.powerSupply = props.powerSupply;
        }
        if (props.waterDisposal != null) {
            objectEntity.waterDisposal = props.waterDisposal;
        }
        if (props.waterSupply != null) {
            objectEntity.waterSupply = props.waterSupply;
        }
        objectEntity.expandability = !!props.expandability;

        objectEntity.isInvestSupport = !!props.isInvestSupport;

        if (props.privileges != null) {
            objectEntity.privileges = props.privileges;
        }
        if (props.provisionTerms != null) {
            objectEntity.provisionTerms = props.provisionTerms;
        }
        if (props.transportInfrastructureAvailability != null) {
            objectEntity.transportInfrastructureAvailability = props.transportInfrastructureAvailability;
        }
        if (props.residentsCount != null) {
            objectEntity.residentsCount = props.residentsCount;
        }
        if (props.realEstateOnSite != null) {
            objectEntity.realEstateOnSite = props.realEstateOnSite;
        }
        if (props.freeAreas != null) {
            objectEntity.freeAreas = props.freeAreas;
        }
        if (props.specialPurpose != null) {
            objectEntity.specialPurpose = props.specialPurpose;
        }


        if (props.externalCode) {
            objectEntity.externalCode = props.externalCode;
        }
        if (props.nearestCity) {
            objectEntity.nearestCity = props.nearestCity;
        }
        if (props.documents) {
            objectEntity.documents = props.documents;
        }
        if (props.validityYears) {
            objectEntity.validityYears = props.validityYears;
        }
        if (props.totalArea) {
            objectEntity.totalArea = props.totalArea;
        }
            objectEntity.possibilityPurchasingObject = !!props.possibilityPurchasingObject;
        if (props.industries) {
            objectEntity.industries = props.industries;
        }
        if (props.services) {
            objectEntity.services = props.services;
        }
        if (props.additionalServices) {
            objectEntity.additionalServices = props.additionalServices;
        }
        if (props.administrator) {
            objectEntity.administrator = props.administrator;
        }
        if (props.addressAdministrator) {
            objectEntity.addressAdministrator = props.addressAdministrator;
        }
        if (props.contactAdministrator) {
            objectEntity.contactAdministrator = props.contactAdministrator;
        }
        if (props.time) {
            objectEntity.time = props.time;
        }
            objectEntity.availabilityFreeCustomZoneRegime = !!props.availabilityFreeCustomZoneRegime;
        if (props.residentCondition) {
            objectEntity.residentCondition = props.residentCondition;
        }
        if (props.minInvestCost) {
            objectEntity.minInvestCost = props.minInvestCost;
        }
        if (props.applicationForm) {
            objectEntity.applicationForm = props.applicationForm;
        }
        if (props.geoType) {
            objectEntity.geoType = props.geoType;
        }
        if (props.layer != null) {
            objectEntity.layer = props.layer;
        }

        objectEntity.landTenure = props.landTenure;
        objectEntity.landCategory = props.landCategory;
        console.log("staticupdateObjectEntityActionForUpload -> objectEntity", objectEntity)

        objectEntity.save((err: any, objectEntitySave: ObjectEntityInterface) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            // console.log("staticupdateObjectEntityAction -> upload", upload)
            return utilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface, ObjectEntityInterface>(objectEntitySave, ObjectEntity.dto)
                .then((item: ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface) => {
                    return item;
                });
        });
    };

    /**
     * Экшен по удалению объекта
     * @param {*} res
     * @param {*} objectEntity
     */
    static removeObjectEntityAction = (res: core.Response, objectEntity: ObjectEntityInterface) => {
        objectEntity.remove((err: any) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            return res.send({
                message: 'Объект успешно удалён',
            });
        });
    };
}

export default ObjectService;
