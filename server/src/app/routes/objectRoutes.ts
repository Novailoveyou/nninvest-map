import { UploadedFile } from 'express-fileupload';
import * as core from 'express-serve-static-core';
import fs from "fs";
import { findIndex } from 'lodash';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import globalConfig from '../../config/globalConfig';
import ERROR_TYPE from '../enums/errorType';
import STATUS_OBJECT from '../enums/statusObject';
import TypeObjectClass from '../enums/typeObject';
import USER_ROLE from '../enums/userRole';
import VisualTypeObjectClass from '../enums/visualTypeObject';
import { CreateObjectPropertiesInterface } from '../global/interface/createObjectProperties';
import {
    AnyObjectsType,
    ObjectEntityInterface,
    ObjectEntityObjectDTOInterface,
    ObjectEntityPropertyDTOInterface,
    ObjectEntitySezDTOInterface,
    ObjectEntitySiteDTOInterface,
    ObjectEntityTasedDTOInterface,
} from '../global/interface/objectEntity';
import { UserInterface } from '../global/interface/user';
import { default as Industry, default as IndustryClass } from '../models/infustry';
import { default as LandCategory, default as LandCategoryClass } from '../models/landCategory';
import { default as CategoryClass } from '../models/category';
import { default as LandTenure, default as LandTenureClass } from '../models/landTenure';
import MunicipalAreaClass from '../models/municipalArea';
import ObjectEntity from '../models/objectEntity';
import Category from '../models/category';
import TypeOfOwnershipClass from '../models/typeOfOwnership';
import authService from '../services/authService';
import ObjectService from '../services/objectService';
import roleGroupService from '../services/roleGroupService';
import utilService from '../services/utilService';
import { CategoryInterface } from '../global/interface/category';

const API_OBJECTS_SERVICE: string = '/api/objects-service/';

interface ListParamsInterface {
    [index: string]: string | RegExp | string[] | boolean | number | object | undefined;
    status?: string;
    type?: string;
    remoteId?: string;
    title?: string | RegExp;
    category?: string[];
    area?: number;
    cadastralNumber?: object | undefined;
}

function findMinMax(arr) {
    let min = arr[0] || 0,
        max = arr[0] || 0;

    for (let i = 1, len = arr.length; i < len; i++) {
        let v = arr[i];
        if (isNaN(arr[i])) {
            continue;
        }

        min = v < min ? v : min;
        max = v > max ? v : max;
    }

    return [min, max];
}

export default (app: core.Express) => {
    app.get(
        `${API_OBJECTS_SERVICE}available-land-tenures`,
        async (req, res) => {
            const items = await LandTenure.model.find({}).lean();
            // const items = [];
            return res.json(items);
        }
    );

    app.get(`${API_OBJECTS_SERVICE}available-types`, async (req, res) => {
        const items = await ObjectEntity.model.distinct('typeArea');
        return res.json(items);
    });
    app.get(
        `${API_OBJECTS_SERVICE}available-ownership-types`,
        async (req, res) => {
            const items = await ObjectEntity.model.distinct('typeOfOwnership', { "type": { $ne: null}});
            return res.json(items);
        }
    );
    app.get(`${API_OBJECTS_SERVICE}available-industries`, async (req, res) => {
        const items = await Industry.model.find({}).lean();
        return res.json(items);
    });

    app.get(`${API_OBJECTS_SERVICE}available-distances`, async (req, res) => {
        // const items = await ObjectEntity.model.find({});
        // const [min, max] = findMinMax(items.map((item) => item.distanceToNN));

        const maxResult = await ObjectEntity.model.aggregate([
            { "$group": { 
                "_id": null,
                "max": { "$max": "$distanceToNN" },
            }}
        ])
        const max = Array.isArray(maxResult) && maxResult[0].max === maxResult[0].max ? maxResult[0].max || 1 : 1;
        return res.json([0, Math.ceil(max)]);
    });

    app.get(`${API_OBJECTS_SERVICE}available-areas`, async (req, res) => {
        // const items = await ObjectEntity.model.find({ type: 'PROPERTY' });
        // const [min, max] = findMinMax(items.map((item) => item.area));

        const maxResult = await ObjectEntity.model.aggregate([
            {
                $match: { type: "PROPERTY" }
            }, 
            { "$group": { 
                "_id": null,
                "max": { "$max": "$area" },
            }}
        ])
        const max = Array.isArray(maxResult) && maxResult[0].max === maxResult[0].max ? maxResult[0].max || 1 : 1;
        return res.json([0, Math.ceil(max)]);
    });

    app.get(
        `${API_OBJECTS_SERVICE}available-additional-investment`,
        async (req, res) => {
            // const items = await ObjectEntity.model.find({});
            // const [min, max] = findMinMax(
            //     items.map((item) => item.additionalInvestment)
            // );

            const maxResult = await ObjectEntity.model.aggregate([
                {
                    $match: { type: "PROPERTY" }
                }, 
                { "$group": { 
                    "_id": null,
                    "max": { "$max": "$additionalInvestment" },
                }}
            ])
            const max = Array.isArray(maxResult) && maxResult[0].max === maxResult[0].max ? maxResult[0].max || 1 : 1;
            return res.json([0, Math.ceil(max)]);
        }
    );

    app.get(`${API_OBJECTS_SERVICE}available-sumInvests`, async (req, res) => {
        // const items = await ObjectEntity.model.find({});
        // const [min, max] = findMinMax(items.map((item) => item.sumInvestments));

        const maxResult = await ObjectEntity.model.aggregate([
            {
                $match: { type: "PROPERTY" }
            }, 
            { "$group": { 
                "_id": null,
                "max": { "$max": "$sumInvestments" },
            }}
        ])
        const max = Array.isArray(maxResult) && maxResult[0].max === maxResult[0].max ? maxResult[0].max || 1 : 1;
        return res.json([0, Math.ceil(max)]);
    });

    app.get(
        `${API_OBJECTS_SERVICE}available-land-categories`,
        async (req, res) => {
            const items = await LandCategory.model.find({}).lean();
            return res.json(items);
        }
    );

    /**
     * Получить список объектов
     * Обязательные параметры:
     *  pageSize - Integer
     *  pageNo - Integer
     */
    app.get(`${API_OBJECTS_SERVICE}list`, (rq, rs) =>
        authService.getUser(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                let distinct = req.query.distinct;
                let filterBlankCoords = req.query.filterBlankCoords;
                let pageSize: number | null = req.query.pageSize != null
                    ? parseInt(req.query.pageSize, 10)
                    : null;
                let pageNo: number | null = req.query.pageNo != null
                ? parseInt(req.query.pageNo, 10)
                : null;
                let showAll = req.query.showAll ? true : false;
                let status: string = req.query.status;
                let type: string = req.query.type;
                let area: number = req.query.area;
                let distance: number = req.query.distance;
                let onlyMy: string = req.query.onlyMy;
                let language: string = req.query.language;
                let searchString: string | null = req.query.searchString;
                let cadastralNumber: string | null = req.query.cadastralNumber;
                let industry: string | null = req.query.industry;

                let landCategory: string | null = req.query.landCategory;
                let municipalArea: string[] | null = req.query.municipalArea
                    ? req.query.municipalArea.split(',')
                    : null;
                let typeOfOwnership: string | null = req.query.typeOfOwnership;
                let landTenure: string[] | null = req.query.landTenure
                    ? req.query.landTenure.split(',')
                    : null;

                let minArea: number = req.query.minArea;
                let maxArea: number = req.query.maxArea;
                let distanceToNNMin: number = req.query.distanceToNNMin;
                let distanceToNNMax: number = req.query.distanceToNNMax;
                // let distanceFromRoadMin: number = req.query.distanceFromRoadMin;
                // let distanceFromRoadMax: number = req.query.distanceFromRoadMax;

                let heatSupply: boolean | null = req.query.heatSupply;
                let gasSupply: boolean | null = req.query.gasSupply;
                let powerSupply: boolean | null = req.query.powerSupply;
                let waterSupply: boolean | null = req.query.waterSupply;
                let waterDisposal: boolean | null = req.query.waterDisposal;
                let expandability: boolean | null = req.query.expandability;

                let typeArea: string | null = req.query.typeArea;
                let freeAreas: string | null = req.query.freeAreas;
                let realEstateOnSite: string | null =
                    req.query.realEstateOnSite;
                let residentsCount: string | null = req.query.residentsCount;
                let privileges: string | null = req.query.privileges;
                let transportInfrastructureAvailability: string | null =
                    req.query.transportInfrastructureAvailability;
                let provisionTerms: string | null = req.query.provisionTerms;
                let specialPurpose: string | null = req.query.specialPurpose;
                let isInvestSupport: boolean | null = req.query.isInvestSupport;
                let layer: string[] | null = req.query.layer === 'clear' ? [] : req.query.layer;
                let excludeTypes: string[] | null = req.query.excludeTypes;
                // Для чего это?
                let externalCode: string | null = req.body.externalCode;
                let nearestCity: string | null = req.body.nearestCity;
                let documents: any[] | null = req.body.documents;
                let validityYears: string | null = req.body.validityYears;
                let totalArea: number | null = req.body.totalArea;
                let possibilityPurchasingObject: boolean | null = req.body.possibilityPurchasingObject;
                let industries: string[] | null = req.body.industries;
                let services: string[] | null = req.body.services;
                let additionalServices: string[] | null = req.body.additionalServices;
                let administrator: string | null = req.body.administrator;
                let addressAdministrator: string | null = req.body.addressAdministrator;
                let contactAdministrator: string | null = req.body.contactAdministrator;
                let time: string | null = req.body.time;
                let availabilityFreeCustomZoneRegime: boolean | null = req.body.availabilityFreeCustomZoneRegime;
                let residentCondition: string | null = req.body.residentCondition;
                let minInvestCost: number | null = req.body.minInvestCost;
                let applicationForm: string | null = req.body.applicationForm;
                let geoType: any | null = req.body.geoType;

                let categories:
                    | string[]
                    | null
                    | undefined = utilService.getArrayParamsFromRequest(
                        req,
                        'categories',
                        true
                    );

                if (!showAll) {
                    if (pageSize === null || pageNo === null || !language) {
                        utilService.sendError(
                            res,
                            null,
                            ERROR_TYPE.enum.REQUIRED_EMPTY.value
                        );
                        return;
                    }
                }
                let params: ListParamsInterface = {};
                if (status || !user) {
                    params.status = !!user ? status : STATUS_OBJECT.enum.ACTIVE;
                }
                if (type) {
                    params.type = type;
                } else if (Array.isArray(excludeTypes)) {
                    params.type = { $nin: excludeTypes };
                }
                if (area) {
                    params.area = area;
                }
                // if(distance === undefined){
                //     params.distance = distance;
                // }
                if (searchString) {
                    params[`title.${language}`] = new RegExp(
                        searchString
                            .replace(/\(/g, '\\(')
                            .replace(/\)/g, '\\)'),
                        'i'
                    );
                }
                if (onlyMy === globalConfig.trueValue && user) {
                    params.remoteId = user.id;
                }
                if (cadastralNumber) {

                    params[`cadastralNumber.${language}`] = {
                        $regex: cadastralNumber,
                        $options: 'i',
                    };
                }

                if (landCategory) {
                    params['landCategory'] = landCategory;
                }
                if (municipalArea) {
                    params['municipalArea'] = { $in: municipalArea };
                }
                if (typeOfOwnership) {
                    params['typeOfOwnership'] = typeOfOwnership;
                }
                if (landTenure) {
                    params['landTenure'] = { $in: landTenure };
                }

                if (industry) {
                    params['industry'] = industry;
                }

                if (req.query.minArea && req.query.maxArea) {
                    params['area'] = {
                        // $exists: true,
                        $gte: Number(minArea),
                        $lte: Number(maxArea),
                    };
                }
                if (req.query.distanceToNNMin && req.query.distanceToNNMax) {
                    params['distanceToNN'] = {
                        // $exists: true,
                        $gte: Number(distanceToNNMin),
                        $lte: Number(distanceToNNMax),
                    };
                }

                // params['distanceFromRoad'] = {
                //     $exists: true,
                //     $gte: Number(distanceFromRoadMin),
                //     $lte: Number(distanceFromRoadMax)
                // }

                if (typeArea != null) {
                    params['typeArea'] = typeArea;
                }
                if (heatSupply != null) {
                    params['heatSupply'] = heatSupply;
                }
                if (gasSupply != null) {
                    params['gasSupply'] = gasSupply;
                }
                if (powerSupply != null) {
                    params['powerSupply'] = powerSupply;
                }
                if (waterSupply != null) {
                    params['waterSupply'] = waterSupply;
                }
                if (waterDisposal != null) {
                    params['waterDisposal'] = waterDisposal;
                }
                if (expandability != null) {
                    params['expandability'] = expandability;
                }
                if (freeAreas != null) {
                    params['freeAreas'] = { $regex: freeAreas, $options: 'i' };
                }
                if (realEstateOnSite != null) {
                    params['realEstateOnSite'] = {
                        $regex: realEstateOnSite,
                        $options: 'i',
                    };
                }
                if (residentsCount != null) {
                    params['residentsCount'] = {
                        $regex: residentsCount,
                        $options: 'i',
                    };
                }
                if (privileges != null) {
                    params['privileges'] = {
                        $regex: privileges,
                        $options: 'i',
                    };
                }
                if (transportInfrastructureAvailability != null) {
                    params['transportInfrastructureAvailability'] = {
                        $regex: transportInfrastructureAvailability,
                        $options: 'i',
                    };
                }
                if (provisionTerms != null) {
                    params['provisionTerms'] = {
                        $regex: provisionTerms,
                        $options: 'i',
                    };
                }
                if (specialPurpose != null) {
                    params['specialPurpose'] = {
                        $regex: specialPurpose,
                        $options: 'i',
                    };
                }

                // if (!isInvestSupport) {
                //     params['isInvestSupport'] = { $ne: true };
                // }

                if (!!externalCode) {
                    params['externalCode'] = externalCode
                }
                if (!!nearestCity) {
                    params['nearestCity'] = nearestCity
                }
                if (!!documents) {
                    params['documents'] = documents
                }
                if (!!validityYears) {
                    params['validityYears'] = validityYears
                }
                if (!!totalArea) {
                    params['totalArea'] = totalArea
                }
                if (!!possibilityPurchasingObject) {
                    params['possibilityPurchasingObject'] = possibilityPurchasingObject
                }
                if (!!industries) {
                    params['industries'] = industries
                }
                if (!!services) {
                    params['services'] = services
                }
                if (!!additionalServices) {
                    params['additionalServices'] = additionalServices
                }
                if (!!administrator) {
                    params['administrator'] = administrator
                }
                if (!!addressAdministrator) {
                    params['addressAdministrator'] = addressAdministrator
                }
                if (!!contactAdministrator) {
                    params['contactAdministrator'] = contactAdministrator
                }
                if (!!time) {
                    params['time'] = time
                }
                if (!!availabilityFreeCustomZoneRegime) {
                    params['availabilityFreeCustomZoneRegime'] = availabilityFreeCustomZoneRegime
                }
                if (!!residentCondition) {
                    params['residentCondition'] = residentCondition
                }
                if (!!minInvestCost) {
                    params['minInvestCost'] = minInvestCost
                }
                if (!!applicationForm) {
                    params['applicationForm'] = applicationForm
                }
                if (!!geoType) {
                    params['geoType'] = geoType
                }
                if (Array.isArray(layer)) {
                    if (layer.length === 0) {
                        params['layer'] = { $in: [null, undefined, ""]} ;
                    } else {
                        params['layer'] = { $in: layer };
                    }
                }

                if (filterBlankCoords) {
                    params.coords = { $exists: true, $ne: [] };
                }

                roleGroupService
                    .getAvailableCategoriesByUser(user)
                    .then(async (availableCategories: any) => {
                        if (!pageSize) {
                            return;
                        }
                        if (availableCategories && user && user.role !== USER_ROLE.enum.ADMIN) {
                            params.category = availableCategories;
                        }
                        if (categories && categories.length) {
                            params.category = categories.filter((item) =>
                                availableCategories.includes(item)
                            );
                        }

                        let categoryModelArray = await Category.model.find()
                        let categoriesMap: any = {};
                        for (const category of categoryModelArray) {
                            categoriesMap[category._id] = Category.minDto(category as CategoryInterface);
                        }
                        const availableCategoriesMap = (availableCategories || []).reduce((acc, red) => {
                            acc[red] = true;
                            return acc;
                        }, {});

                        ObjectEntity.model.aggregate([
                            {
                                $match: params
                            },
                            {
                                $sort: { [`title.${language}`]: 1 }
                            },
                            distinct && {
                                $group: { 
                                    _id: "$coords",
                                    id: { $first: "$_id" },
                                    category: { $first: "$category" },
                                    type: { $first: "$type" },
                                    title: { $first: "$title" },
                                    weight: { $first: "$weight" },
                                    visualType: { $first: "$visualType" },
                                    coords: { $first: "$coords" },
                                    color: { $first: "$color" },
                                    municipalArea: { $first: "$municipalArea" },
                                }
                            },
                            {
                                $facet: {
                                  items: !showAll ? [
                                    {
                                      $skip: pageNo * pageSize
                                    },
                                    {
                                      $limit: pageSize
                                    }
                                  ] : [],
                                  totalCount: [
                                    {
                                      $count: "count"
                                    }
                                  ]
                                }
                            },
                            {
                                $unwind: "$totalCount"
                            }
                        ].filter(Boolean)).exec(
                            (
                                err: any,
                                [resultEntities]: [{items: ObjectEntityInterface[], totalCount: { count: number}}]
                            ) => {
                                if (err) {
                                    utilService.sendError(res, err);
                                    return;
                                }
                                if (!resultEntities) {
                                    res.send({
                                        items: [],
                                        totalCount: 0,
                                    });
                                    return;
                                }
                                const  objectEntities: ObjectEntityInterface[] = resultEntities.items || [];
                                const count = resultEntities.totalCount ? resultEntities.totalCount.count || 0 : 0;

                                res.send({
                                    items: objectEntities.map(n => ({
                                        ...ObjectEntity.dto(n, true),
                                        id: n._id || n.id ,
                                        category: n.category ? categoriesMap[n.category] : n.category,
                                        availableEdit: (user && user.role && user.role !== USER_ROLE.enum.ADMIN)
                                            ? n.category && availableCategoriesMap[n.category] && n.status !== STATUS_OBJECT.enum.DELETE
                                            : !!user && n.status !== STATUS_OBJECT.enum.DELETE
                                    })),
                                    totalCount: count,
                                });
                                return;
                            }
                        );
                    })
                    .catch((error) => console.log(error));
                return;
            }
        )
    );

    /**
     * Получить фотографию объекта
     */
    app.get(`${API_OBJECTS_SERVICE}photo/:photoId`, (req, res) => {
        let file = `/objects/${req.params.photoId}.jpg`;
        if (['.png', '.gif', '.jpg', '.jpeg'].some(n => req.params.photoId.endsWith(n))) {
            file = `/objects/${req.params.photoId}`;
        }
        res.download(file);
    });

    /**
     * Загрузить новую фотографию на сервер
     */
    app.post(`${API_OBJECTS_SERVICE}upload-photo`, (req, res) => {
        const staticDir = './objects';
        if (!req.files) {
            return utilService.sendError(
                res,
                null,
                ERROR_TYPE.enum.REQUIRED_EMPTY.value
            );
        }
        let sampleFile: UploadedFile | UploadedFile[] = req.files.data;
        if (sampleFile instanceof Array) {
            return utilService.sendError(
                res,
                null,
                ERROR_TYPE.enum.REQUIRED_EMPTY.value
            );
        }
        // if (!fs.existsSync(staticDir)) {
        //     fs.mkdirSync(staticDir)
        // }
        const extension = typeof sampleFile.name === 'string' ? sampleFile.name.split('.').pop() : 'jpg';
        const name: string = `upload_${new Date().getTime()}`;
        return sampleFile.mv(`${staticDir}/${name}.${extension}`, (err: any) => {
            if (err) {
                return utilService.sendError(
                    res,
                    null,
                    ERROR_TYPE.enum.REQUIRED_EMPTY.value
                );
            }
            return res.send(`${name}.${extension}`);
        });
    });

    /**
     * Получить один объект
     */
    app.get(`${API_OBJECTS_SERVICE}:id`, (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                let id: string = req.params.id;
                ObjectEntity.model
                    .find({
                        _id: id,
                    }).lean()
                    .exec((err: any, objectEntity: any[]) => {
                        // console.log("objectEntity", objectEntity)
                        if (err) {
                            return utilService.sendError(res, err);
                        }
                        if (!objectEntity || !objectEntity.length) {
                            return utilService.sendError(
                                res,
                                null,
                                ERROR_TYPE.enum.RESULT_EMPTY.value
                            );
                        }

                        return utilService
                            .convertToDTOWithCallback<
                                AnyObjectsType,
                                ObjectEntityInterface
                            >(objectEntity[0], ObjectEntity.dto)
                            .then(
                                (
                                    item: AnyObjectsType
                                ) => {
                                    if (
                                        user &&
                                        user.role !== USER_ROLE.enum.ADMIN
                                    ) {
                                        roleGroupService
                                            .getAvailableCategoriesByUser(user)
                                            .then((cat: any) => {
                                                item.availableEdit =
                                                    findIndex(cat, (el) =>
                                                        item.category
                                                            ? el ===
                                                            item.category.id
                                                            : false
                                                    ) > -1;
                                                res.send(item);
                                            });
                                        return;
                                    } else {
                                        item.availableEdit = !!user;
                                        res.send(item);
                                        return;
                                    }
                                }
                            );
                    });
            }
        )
    );

    function getSearchParamsFromQuery(query, municipalAreas) {
        let municipalAreasMap = {};
        for (const id in municipalAreas) {
            municipalAreasMap[municipalAreas[id]] = id;
        }

        let params = {};

        if (query.area) {
            let area = query.area.toLowerCase();
            if (area.includes('-')) {
                let [minArea, maxArea] = area.split('-');
                minArea = Number(minArea);
                maxArea = Number(maxArea);

                params['area'] = {
                    $gte: minArea,
                    $lte: maxArea,
                };
            }
            if (area.includes('Более')) {
                let value = area.split('Более').trim();

                params['area'] = {
                    $gte: Number(value),
                };
            }
            if (area.includes('Менее')) {
                let value = area.split('Менее').trim();
                params['area'] = {
                    $lte: Number(value),
                };
            }
        }

        if (query.distanceToNN) {
            let distanceToNN = query.distanceToNN.toLowerCase();
            if (distanceToNN.includes('-')) {
                let [minDistanceToNN, maxDistanceToNN] = distanceToNN.split(
                    '-'
                );
                minDistanceToNN = Number(minDistanceToNN);
                maxDistanceToNN = Number(maxDistanceToNN);

                params['distanceToNN'] = {
                    $gte: minDistanceToNN,
                    $lte: maxDistanceToNN,
                };
            }
            if (distanceToNN.includes('Более')) {
                let value = distanceToNN.split('Более').trim();

                params['distanceToNN'] = {
                    $gte: Number(value),
                };
            }
            if (distanceToNN.includes('Менее')) {
                let value = distanceToNN.split('Менее').trim();
                params['distanceToNN'] = {
                    $lte: Number(value),
                };
            }
        }

        if (query.typeOfOwnership) {
            let typeOfOwnershipMap = {
                Частная: 'PRIVATE',
                Муниципальная: 'MUNICIPAL',
                'Собственность Нижегородской области': 'REGIONAL',
                Федеральная: 'FEDERAL',
                'Собственность не разграничена': 'UNLIMITED',
            };
            params['typeOfOwnership'] =
                typeOfOwnershipMap[query.typeOfOwnership];
        }

        if (query.municipalArea) {
            params['municipalArea'] = municipalAreasMap[query.municipalArea];
        }

        if (query.typeArea) {
            let typeAreasMap = {
                Greenfield: 'GREENFIELD',
                'Greenfield и Brownfield': ['BROWNFIELD', 'GREENFIELD'],
                Brownfield: 'BROWNFIELD',
            };

            if (query.typeArea === 'Greenfield и Brownfield') {
                params['typeArea'] = { $in: typeAreasMap[query.typeArea] };
            } else {
                params['typeArea'] = typeAreasMap[query.typeArea];
            }
        }

        return params;
    }

    app.post(`${API_OBJECTS_SERVICE}getobjects`, async (req, res) => {
        // getSearchParamsFromQuery(req.query);
        // console.log(req.query);

        const municipalAreas = await MunicipalAreaClass.model.find({}).lean();
        const industries = await IndustryClass.model.find({}).lean();
        const landCategories = await LandCategoryClass.model.find({}).lean();
        const landTenures = await LandTenureClass.model.find({}).lean();
        const typeOfOwnerships = await TypeOfOwnershipClass.model.find({}).lean();

        let municipalAreasMap = {};
        let industriesMap = {};
        let landCategoriesMap = {};
        let landTenuresMap = {};
        let typesOfOwnershipMap = {};
        let visualTypeMap = {
            POINT: 'Точка',
            LINE: 'Линия',
            POLYGON: 'Полигон',
        };

        for (const item of municipalAreas) {
            municipalAreasMap[item.id] = {
                title: item.title,
                areaContacts: item.areaContacts
            }
        }
        for (const item of typeOfOwnerships) {
            typesOfOwnershipMap[item._id] = item.title;
        }
        for (const item of industries) {
            industriesMap[item.id] = item.title;
        }
        for (const item of landCategories) {
            landCategoriesMap[item.id] = item.title;
        }
        for (const item of landTenures) {
            landTenuresMap[item.id] = item.title;
        }

        const defaultParams = {
            //type: TypeObjectClass.enum.PROPERTY,
            status: STATUS_OBJECT.enum.ACTIVE,
        };

        console.log('query is: ', JSON.stringify(req.query, null, 2));

        const count = await ObjectEntity.model.count(
            Object.assign(
                {},
                defaultParams,
                getSearchParamsFromQuery(req.query, municipalAreasMap)
            )
        );

        let query = null;
        let page = req.query.page;
        if (page) {
            page = Number(page);

            const pageSize = 5;
            query = ObjectEntity.model
                .find(
                    Object.assign(
                        {},
                        defaultParams,
                        getSearchParamsFromQuery(req.query, municipalAreasMap)
                    )
                )
                .limit(pageSize)
                .skip(pageSize * page);
        } else {
            query = ObjectEntity.model.find(
                Object.assign(
                    {},
                    defaultParams,
                    getSearchParamsFromQuery(req.query, municipalAreasMap)
                )
            );
        }
        if (!query) {
            return res.end();
        }

        query.exec((err: any, objectEntities: ObjectEntityInterface[]) => {
            utilService
                .convertToDTOWithCallback<AnyObjectsType,
                    ObjectEntityInterface
                >(objectEntities, ObjectEntity.dto)
                .then(
                    (
                        items: Array<AnyObjectsType>
                    ) => {
                        let newItems = items.map((item) => {
                            if (item.municipalArea) {
                                item.municipalArea =
                                    municipalAreasMap[item.municipalArea];
                            }
                            if (item.industry) {
                                item.industry = industriesMap[item.industry];
                            }
                            if (item.landCategory) {
                                item.landCategory =
                                    landCategoriesMap[item.landCategory];
                            }
                            if (item.landTenure) {
                                item.landTenure =
                                    landTenuresMap[item.landTenure];
                            }
                            item.typeOfOwnership =
                                typesOfOwnershipMap[item.typeOfOwnership];
                            item.visualType = visualTypeMap[item.visualType];

                            return item;
                        });
                        return res.json({
                            count: count,
                            projects: newItems,
                        });
                    }
                );
        });
    });

    app.get(`${API_OBJECTS_SERVICE}getobjects/:id`, async (req, res) => {
        const id = req.params.id;
        if (!id) {
            return utilService.sendError(
                res,
                null,
                ERROR_TYPE.enum.REQUIRED_EMPTY.value
            );
        }

        try {
            const entity = await ObjectEntity.model.findById(id).lean() as ObjectEntityInterface;

            const [
                category,
                industry,
                landCategory,
                landTenure,
                typeOfOwnership
            ] = await Promise.all([
                entity.category ? CategoryClass.model.findById(entity.category).lean() : null,
                entity.industry ? IndustryClass.model.findById(entity.industry).lean() : null,
                entity.landCategory ? LandCategoryClass.model.findById(entity.landCategory).lean() : null,
                entity.landTenure ? LandTenureClass.model.findById(entity.landTenure).lean() : null,
                entity.typeOfOwnership ? TypeOfOwnershipClass.model.findById(entity.typeOfOwnership).lean() : null,
            ]);

            const dtoEntity = ObjectEntity.dto(entity, true);

            dtoEntity.category = category ? CategoryClass.minDto(category) : null;
            dtoEntity.industry = industry;
            dtoEntity.landCategory = landCategory;
            dtoEntity.landTenure = landTenure;
            dtoEntity.typeOfOwnership = typeOfOwnership;

            res.json(dtoEntity)
        } catch(error) {
            return utilService.sendError(
                res,
                error,
                ERROR_TYPE.enum.REQUIRED_EMPTY.value
            );
        }
    });

    app.post(`${API_OBJECTS_SERVICE}upload`, async (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            async (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                const objects = req.body;

                function validateArrayLangField(objectEntity: any, newObject: any, lang: string, fieldName: "taxes" | "features") {
                    if (!Array.isArray(newObject[fieldName])) return;
                    if (!Array.isArray(objectEntity[fieldName])) objectEntity[fieldName] = [];

                    const oldTaxLength = objectEntity[fieldName].length;
                    const newTaxLength = newObject[fieldName].length;

                    for (let index = 0, len = Math.max(oldTaxLength, newTaxLength); index < len; index++) {
                        if (index < newTaxLength) {
                            if (!objectEntity[fieldName][index]) {
                                objectEntity[fieldName].push(newObject[fieldName][index]);
                            } else {
                                objectEntity[fieldName][index].name[lang] = newObject[fieldName][index].name[lang];
                                objectEntity[fieldName][index].value[lang] = newObject[fieldName][index].value[lang];
                            }
                        } else {
                            objectEntity[fieldName][index].name[lang] = "";
                            objectEntity[fieldName][index].value[lang] = "";

                            if (!Object.values(objectEntity[fieldName][index].name).some(Boolean) &&
                                !Object.values(objectEntity[fieldName][index].value).some(Boolean)
                            ) {
                                objectEntity[fieldName][index] = null;
                            }
                        }
                    }
                    objectEntity[fieldName] = objectEntity[fieldName].filter(Boolean)
                }

                // let currentObjects = await ObjectEntity.model.find({
                //     $or: [
                //         {
                //             _id: {
                //                 $in: objects
                //                     .filter((object) => object.id)
                //                     .map((object) => object.id),
                //             },
                //         },
                //         {
                //             'title.RUSSIAN': {
                //                 $in: objects.map((object) => ({
                //                     $regex: object.title.RUSSIAN,
                //                     $options: 'i',
                //                 })),
                //             },
                //         },
                //     ],
                // });
                // let objectsMap = {};
                // for (const object of currentObjects) {
                //     objectsMap[object.id] = object;
                // }

                let i = 0;
                try {
                    for (const object of objects) {
                        let newObject = {
                            type: object.type,
                            category: object.category,
                            stateObject: object.stateObjectId,
                            address: object.address,
                            title: object.title,
                            site: object.site,
                            visualType: object.visualType,
                            sumInvestments: object.sumInvestments,
                            owner: object.owner,
                            contact: object.contact,
                            phone: object.phone,
                            heating: object.heating,
                            gas: object.gas,
                            accessRoads: object.accessRoads,
                            separateEntry: object.separateEntry,
                            typeOfOwnership: object.typeOfOwnership,
                            coords: object.coords,
                            // color: object.color,
                            // weight: object.weight,
                            area: object.area,
                            cadastralNumber: object.cadastralNumber,
                            dopInfo: object.dopInfo,
                            typeArea: object.typeArea,
                            status: object.status,
                            distanceToNN: object.distanceToNN,
                            municipalArea: object.municipalArea,
                            industry: object.industry,
                            gasSupply: object.gasSupply,
                            heatSupply: object.heatSupply,
                            powerSupply: object.powerSupply,
                            waterSupply: object.waterSupply,
                            waterDisposal: object.waterDisposal,
                            distanceFromRoad: object.distanceFromRoad,
                            privileges: object.privileges,
                            provisionTerms: object.provisionTerms,
                            transportInfrastructureAvailability:
                                object.transportInfrastructureAvailability,
                            residentsCount: object.residentsCount,
                            realEstateOnSite: object.realEstateOnSite,
                            freeAreas: object.freeAreas,
                            specialPurpose: object.specialPurpose,
                            expandability: object.expandability,
                            landTenure: object.landTenure,
                            landCategory: object.landCategory,
                            additionalInvestment: object.additionalInvestment,
                            directionActivity: object.directionActivity,
                            isInvestSupport:  object.isInvestSupport,

                            cadastralCost: object.cadastralCost,
                            rentCost: object.rentCost,
                            hazardClass: object.hazardClass,
                            restrictions: object.restrictions,
                            communicationAndInternet: object.communicationAndInternet,
                            taxesField: object.taxesField,
                            territorialZones: object.territorialZones,

                            externalCode: object.externalCode,
                            nearestCity: object.nearestCity,
                            documents: object.documents,
                            validityYears: object.validityYears,
                            totalArea: object.totalArea,
                            possibilityPurchasingObject: object.possibilityPurchasingObject,
                            industries: object.industries,
                            services: object.services,
                            additionalServices: object.additionalServices,
                            administrator: object.administrator,
                            addressAdministrator: object.addressAdministrator,
                            contactAdministrator: object.contactAdministrator,
                            time: object.time,
                            availabilityFreeCustomZoneRegime: object.availabilityFreeCustomZoneRegime,
                            residentCondition: object.residentCondition,
                            minInvestCost: object.minInvestCost,
                            applicationForm: object.applicationForm,
                            geoType: object.geoType,
                            layer: object.layer,
                            createDateObject: object.createDateObject,
                            taxes: object.taxes,
                            features: object.features,
                        };

                        i++;
                        // let findObject = currentObjects.find(item => item._id === object.id || item.title.RUSSIAN.includes(object.title.RUSSIAN) || object.title.RUSSIAN.includes(item.title.RUSSIAN));
                        // let query = {'title.RUSSIAN': { $regex: object.title.RUSSIAN, $options: 'i' }};
                        let query = {};
                        if (object.id) {
                            query = { _id: object.id };
                        }

                        let findObject = null;
                        if (Object.keys(query).length) {
                            findObject = await ObjectEntity.model.findOne(
                                query
                            );
                        } else {
                            findObject = null;
                        }

                        let lang = Object.keys(newObject.title)[0];

                        if (findObject) {
                            console.log('update', i - 1);
                            newObject.id = findObject._id;
                            newObject.photos = [];
                            newObject.photoComments = [];

                            let objectEntity = findObject;
                            objectEntity.type = newObject.type;
                            if (newObject.title && newObject.title[lang]) {
                                objectEntity.title[lang] =
                                    newObject.title[lang];
                            }
                            if (newObject.address && newObject.address[lang]) {
                                objectEntity.address[lang] =
                                    newObject.address[lang];
                            }
                            if (newObject.owner && newObject.owner[lang]) {
                                objectEntity.owner[lang] =
                                    newObject.owner[lang];
                            }
                            if (newObject.contact && newObject.contact[lang]) {
                                objectEntity.contact[lang] =
                                    newObject.contact[lang];
                            }
                            if (newObject.phone && newObject.phone[lang]) {
                                objectEntity.phone[lang] =
                                    newObject.phone[lang];
                            }
                            if (newObject.site && newObject.site[lang]) {
                                objectEntity.site[lang] =
                                    newObject.site[lang];
                            }
                            if (newObject.area) {
                                objectEntity.area = newObject.area;
                            }
                            if (newObject.cadastralNumber && newObject.cadastralNumber[lang]) {
                                objectEntity.cadastralNumber[lang] =
                                    newObject.cadastralNumber[lang];
                            }
                            if (newObject.dopInfo && newObject.dopInfo[lang]) {
                                objectEntity.dopInfo[lang] =
                                    newObject.dopInfo[lang];
                            }
                            if (newObject.typeArea) {
                                objectEntity.typeArea = newObject.typeArea;
                            }
                            if (newObject.distanceToNN != null) {
                                objectEntity.distanceToNN =
                                    newObject.distanceToNN;
                            }

                            if (newObject.additionalInvestment != null) {
                                objectEntity.additionalInvestment =
                                    newObject.additionalInvestment;
                            }

                            if (newObject.municipalArea != null) {
                                objectEntity.municipalArea =
                                    newObject.municipalArea;
                            }
                            if (newObject.industry != null) {
                                objectEntity.industry = newObject.industry;
                            }
                            if (newObject.visualType != null) {
                                objectEntity.visualType = newObject.visualType;
                            }
                            if (Array.isArray(newObject.coords)) {
                                objectEntity.coords = newObject.coords;
                            }
                            if (newObject.category) {
                                objectEntity.category = newObject.category;
                            }
                            if (newObject.stateObject) {
                                objectEntity.stateObject =
                                    newObject.stateObject;
                            }
                            if (newObject.typeOfOwnership) {
                                objectEntity.typeOfOwnership =
                                    newObject.typeOfOwnership;
                            }

                            objectEntity.sumInvestments =
                                newObject.sumInvestments;
                            objectEntity.accessRoads = !!newObject.accessRoads;
                            objectEntity.separateEntry = !!newObject.separateEntry;
                            // objectEntity.color = newObject.color;
                            // objectEntity.weight = newObject.weight;
                            if (newObject.status) {
                                objectEntity.status = newObject.status;
                            }

                            if (newObject.distanceFromRoad != null) {
                                objectEntity.distanceFromRoad =
                                    newObject.distanceFromRoad;
                            }

                            objectEntity.accessRoads = !!newObject.accessRoads;
                            objectEntity.separateEntry = !!newObject.separateEntry;
                            objectEntity.isInvestSupport = !!newObject.isInvestSupport;

                            if (newObject.directionActivity != null && newObject.directionActivity[lang]) {
                                objectEntity.directionActivity[lang] =
                                    newObject.directionActivity[lang];
                            }

                            if (newObject.heatSupply != null && newObject.heatSupply[lang]) {
                                objectEntity.heatSupply[lang] =
                                    newObject.heatSupply[lang];
                            }
                            if (newObject.gasSupply != null && newObject.gasSupply[lang]) {
                                objectEntity.gasSupply[lang] =
                                    newObject.gasSupply[lang];
                            }
                            if (newObject.powerSupply != null && newObject.powerSupply[lang]) {
                                objectEntity.powerSupply[lang] =
                                    newObject.powerSupply[lang];
                            }
                            if (newObject.waterDisposal != null && newObject.waterDisposal[lang]) {
                                objectEntity.waterDisposal[lang] =
                                    newObject.waterDisposal[lang];
                            }
                            if (newObject.waterSupply != null && newObject.waterSupply[lang]) {
                                objectEntity.waterSupply[lang] =
                                    newObject.waterSupply[lang];
                            }
                            objectEntity.expandability = !!newObject.expandability;

                            if (newObject.privileges != null && newObject.privileges[lang]) {
                                objectEntity.privileges[lang] =
                                    newObject.privileges[lang];
                            }
                            if (newObject.provisionTerms != null && newObject.provisionTerms[lang]) {
                                objectEntity.provisionTerms[lang] =
                                    newObject.provisionTerms[lang];
                            }
                            if (
                                newObject.transportInfrastructureAvailability !=
                                null
                                && newObject.transportInfrastructureAvailability[lang]
                            ) {
                                objectEntity.transportInfrastructureAvailability[
                                    lang
                                ] =
                                    newObject.transportInfrastructureAvailability[
                                    lang
                                    ];
                            }
                            if (newObject.residentsCount != null && newObject.residentsCount[lang]) {
                                objectEntity.residentsCount[lang] =
                                    newObject.residentsCount[lang];
                            }
                            if (newObject.realEstateOnSite != null && newObject.realEstateOnSite[lang]) {
                                objectEntity.realEstateOnSite[lang] =
                                    newObject.realEstateOnSite[lang];
                            }
                            if (newObject.freeAreas != null && newObject.freeAreas[lang]) {
                                objectEntity.freeAreas[lang] =
                                    newObject.freeAreas[lang];
                            }
                            if (newObject.specialPurpose != null && newObject.specialPurpose[lang]) {
                                objectEntity.specialPurpose[lang] =
                                    newObject.specialPurpose[lang];
                            }

                            if (newObject.landTenure) {
                                objectEntity.landTenure = newObject.landTenure;
                            }
                            if (newObject.landCategory) {
                                objectEntity.landCategory =
                                    newObject.landCategory;
                            }

                            if (newObject.rentCost != null && newObject.rentCost[lang]) {
                                objectEntity.rentCost[lang] =
                                    newObject.rentCost[lang];
                            }
                            if (newObject.cadastralCost != null) {
                                objectEntity.cadastralCost =
                                    newObject.cadastralCost;
                            }
                            if (newObject.hazardClass != null && newObject.hazardClass[lang]) {
                                objectEntity.hazardClass[lang] =
                                    newObject.hazardClass[lang];
                            }
                            if (newObject.restrictions != null && newObject.restrictions[lang]) {
                                objectEntity.restrictions[lang] =
                                    newObject.restrictions[lang];
                            }
                            if (newObject.communicationAndInternet != null && newObject.communicationAndInternet[lang]) {
                                objectEntity.communicationAndInternet[lang] =
                                    newObject.communicationAndInternet[lang];
                            }
                            if (newObject.taxesField != null && newObject.taxesField[lang]) {
                                objectEntity.taxesField[lang] =
                                    newObject.taxesField[lang];
                            }
                            if (newObject.territorialZones != null && newObject.territorialZones[lang]) {
                                objectEntity.territorialZones[lang] =
                                    newObject.territorialZones[lang];
                            }

                            if (newObject.externalCode != null) {
                                objectEntity.externalCode = newObject.externalCode
                            }
                            if (newObject.nearestCity != null && newObject.nearestCity[lang]) {
                                objectEntity.nearestCity[lang] = newObject.nearestCity[lang]
                            }
                            // if (newObject.documents != null && newObject.documents[lang]) {
                            //     properties.documents[lang] = newObject.documents[lang]
                            // }
                            if (newObject.validityYears != null) {
                                objectEntity.validityYears = newObject.validityYears
                            }
                            if (newObject.totalArea != null) {
                                objectEntity.totalArea = newObject.totalArea
                            }
                            objectEntity.possibilityPurchasingObject = !!newObject.possibilityPurchasingObject
                            // if (newObject.industries != null && newObject.industries[lang]) {
                            //     properties.industries[lang] = newObject.industries[lang]
                            // }
                            if (newObject.services != null && newObject.services[lang]) {
                                objectEntity.services[lang] = newObject.services[lang]
                            }
                            if (newObject.additionalServices != null && newObject.additionalServices[lang]) {
                                objectEntity.additionalServices[lang] = newObject.additionalServices[lang]
                            }
                            if (newObject.administrator != null && newObject.administrator[lang]) {
                                objectEntity.administrator[lang] = newObject.administrator[lang]
                            }
                            if (newObject.addressAdministrator != null && newObject.addressAdministrator[lang]) {
                                objectEntity.addressAdministrator[lang] = newObject.addressAdministrator[lang]
                            }
                            if (newObject.contactAdministrator != null && newObject.contactAdministrator[lang]) {
                                objectEntity.contactAdministrator[lang] = newObject.contactAdministrator[lang]
                            }
                            if (newObject.time != null && newObject.time[lang]) {
                                objectEntity.time[lang] = newObject.time[lang]
                            }
                            objectEntity.availabilityFreeCustomZoneRegime = !!newObject.availabilityFreeCustomZoneRegime
                            if (newObject.residentCondition != null && newObject.residentCondition[lang]) {
                                objectEntity.residentCondition[lang] = newObject.residentCondition[lang]
                            }
                            if (newObject.minInvestCost != null && Number(newObject.minInvestCost) === Number(newObject.minInvestCost)) {
                                objectEntity.minInvestCost = newObject.minInvestCost
                            }
                            if (newObject.applicationForm != null && newObject.applicationForm[lang]) {
                                objectEntity.applicationForm[lang] = newObject.applicationForm[lang]
                            }
                            if (newObject.geoType != null && newObject.geoType[lang]) {
                                objectEntity.geoType[lang] = newObject.geoType[lang]
                            }

                            if (newObject.layer != null) {
                                objectEntity.layer =
                                    newObject.layer;
                            }
                            if (newObject.createDateObject != null) {
                                objectEntity.createDateObject =
                                    newObject.createDateObject;
                            }
                            validateArrayLangField(objectEntity, newObject, lang, "taxes");
                            validateArrayLangField(objectEntity, newObject, lang, "features");

                            objectEntity.save();
                            // result = ObjectService.updateObjectEntityActionForUpload(res, objectsMap[object.id], newObject);
                        } else {
                            console.log('create', i - 1);
                            let properties = new ObjectEntity.model({
                                remoteId: user.id,
                                type: newObject.type,
                                title: newObject.title,
                                address: newObject.address,
                                visualType: newObject.visualType || VisualTypeObjectClass.enum.POINT,
                                category: newObject.category,
                                coords: Array.isArray(newObject.coords) ? newObject.coords : [],
                            });
                            // let properties: CreateObjectPropertiesInterface = {
                            //     remoteId: user.id,
                            //     type: newObject.type,
                            //     title: newObject.title,
                            //     address: newObject.address,
                            //     visualType: newObject.visualType || VisualTypeObjectClass.enum.POINT,
                            //     category: newObject.category,
                            //     coords: Array.isArray(newObject.coords) ? newObject.coords : [],
                            // };

                            if (newObject.stateObject) {
                                properties.stateObject = newObject.stateObject;
                            }

                            if (newObject.sumInvestments) {
                                properties.sumInvestments =
                                    newObject.sumInvestments;
                            }
                            if (newObject.owner) {
                                properties.owner = newObject.owner;
                            }
                            if (newObject.contact) {
                                properties.contact = newObject.contact;
                            }
                            if (newObject.phone) {
                                properties.phone = newObject.phone;
                            }

                            if (newObject.site) {
                                properties.site = newObject.site;
                            }

                            if (newObject.area) {
                                properties.area = newObject.area;
                            }
                            if (newObject.cadastralNumber) {
                                properties.cadastralNumber =
                                    newObject.cadastralNumber;
                            }
                            if (newObject.dopInfo) {
                                properties.dopInfo = newObject.dopInfo;
                            }
                            if (newObject.typeArea) {
                                properties.typeArea = newObject.typeArea;
                            }
                            if (newObject.distanceToNN != null) {
                                properties.distanceToNN =
                                    newObject.distanceToNN;
                            }
                            if (newObject.municipalArea != null) {
                                properties.municipalArea =
                                    newObject.municipalArea;
                            }
                            if (newObject.industry != null) {
                                properties.industry = newObject.industry;
                            }
                            if (newObject.distanceFromRoad != null) {
                                properties.distanceFromRoad =
                                    newObject.distanceFromRoad;
                            }
                            if (newObject.additionalInvestment != null) {
                                properties.additionalInvestment =
                                    newObject.additionalInvestment;
                            }

                            if (newObject.directionActivity != null) {
                                properties.directionActivity =
                                    newObject.directionActivity;
                            }

                            properties.accessRoads = !!newObject.accessRoads;
                            properties.separateEntry = !!newObject.separateEntry;
                            properties.isInvestSupport = !!newObject.isInvestSupport;

                            if (newObject.heatSupply != null) {
                                properties.heatSupply = newObject.heatSupply;
                            }
                            if (newObject.gasSupply != null) {
                                properties.gasSupply = newObject.gasSupply;
                            }
                            if (newObject.powerSupply != null) {
                                properties.powerSupply = newObject.powerSupply;
                            }
                            if (newObject.waterDisposal != null) {
                                properties.waterDisposal =
                                    newObject.waterDisposal;
                            }
                            if (newObject.waterSupply != null) {
                                properties.waterSupply = newObject.waterSupply;
                            }

                            properties.expandability = !!newObject.expandability;

                            if (newObject.privileges != null) {
                                properties.privileges = newObject.privileges;
                            }
                            if (newObject.provisionTerms != null) {
                                properties.provisionTerms =
                                    newObject.provisionTerms;
                            }
                            if (
                                newObject.transportInfrastructureAvailability !=
                                null
                            ) {
                                properties.transportInfrastructureAvailability =
                                    newObject.transportInfrastructureAvailability;
                            }
                            if (newObject.residentsCount != null) {
                                properties.residentsCount =
                                    newObject.residentsCount;
                            }
                            if (newObject.realEstateOnSite != null) {
                                properties.realEstateOnSite =
                                    newObject.realEstateOnSite;
                            }
                            if (newObject.freeAreas != null) {
                                properties.freeAreas = newObject.freeAreas;
                            }
                            if (newObject.specialPurpose != null) {
                                properties.specialPurpose =
                                    newObject.specialPurpose;
                            }
                            properties.landTenure = newObject.landTenure;
                            properties.landCategory = newObject.landCategory;

                            if (newObject.typeOfOwnership) {
                                properties.typeOfOwnership =
                                    newObject.typeOfOwnership;
                            }

                            if (newObject.rentCost != null) {
                                properties.rentCost =
                                    newObject.rentCost;
                            }
                            if (newObject.cadastralCost != null) {
                                properties.cadastralCost =
                                    newObject.cadastralCost;
                            }
                            if (newObject.hazardClass != null) {
                                properties.hazardClass =
                                    newObject.hazardClass;
                            }
                            if (newObject.restrictions != null) {
                                properties.restrictions =
                                    newObject.restrictions;
                            }
                            if (newObject.communicationAndInternet != null) {
                                properties.communicationAndInternet =
                                    newObject.communicationAndInternet;
                            }
                            if (newObject.taxesField != null) {
                                properties.taxesField =
                                    newObject.taxesField;
                            }
                            if (newObject.territorialZones != null) {
                                properties.territorialZones =
                                    newObject.territorialZones;
                            }

                            if (newObject.externalCode != null) {
                                properties.externalCode = newObject.externalCode
                            }
                            if (newObject.nearestCity != null && newObject.nearestCity[lang]) {
                                properties.nearestCity[lang] = newObject.nearestCity[lang]
                            }
                            // if (newObject.documents != null && newObject.documents[lang]) {
                            //     properties.documents[lang] = newObject.documents[lang]
                            // }
                            if (newObject.validityYears != null) {
                                properties.validityYears = newObject.validityYears
                            }
                            if (newObject.totalArea != null) {
                                properties.totalArea = newObject.totalArea
                            }
                            properties.possibilityPurchasingObject = !!newObject.possibilityPurchasingObject
                            // if (newObject.industries != null && newObject.industries[lang]) {
                            //     properties.industries[lang] = newObject.industries[lang]
                            // }
                            if (newObject.services != null && newObject.services[lang]) {
                                properties.services[lang] = newObject.services[lang]
                            }
                            if (newObject.additionalServices != null && newObject.additionalServices[lang]) {
                                properties.additionalServices[lang] = newObject.additionalServices[lang]
                            }
                            if (newObject.administrator != null && newObject.administrator[lang]) {
                                properties.administrator[lang] = newObject.administrator[lang]
                            }
                            if (newObject.addressAdministrator != null && newObject.addressAdministrator[lang]) {
                                properties.addressAdministrator[lang] = newObject.addressAdministrator[lang]
                            }
                            if (newObject.contactAdministrator != null && newObject.contactAdministrator[lang]) {
                                properties.contactAdministrator[lang] = newObject.contactAdministrator[lang]
                            }
                            if (newObject.time != null && newObject.time[lang]) {
                                properties.time[lang] = newObject.time[lang]
                            }
                            properties.availabilityFreeCustomZoneRegime = !!newObject.availabilityFreeCustomZoneRegime
                            if (newObject.residentCondition != null && newObject.residentCondition[lang]) {
                                properties.residentCondition[lang] = newObject.residentCondition[lang]
                            }
                            if (newObject.minInvestCost != null && Number(newObject.minInvestCost) === Number(newObject.minInvestCost)) {
                                properties.minInvestCost = newObject.minInvestCost
                            }
                            if (newObject.applicationForm != null && newObject.applicationForm[lang]) {
                                properties.applicationForm[lang] = newObject.applicationForm[lang]
                            }
                            if (newObject.geoType != null && newObject.geoType[lang]) {
                                properties.geoType[lang] = newObject.geoType[lang]
                            }

                            if (newObject.layer != null) {
                                properties.layer =
                                    newObject.layer;
                            }
                            if (newObject.createDateObject != null) {
                                properties.createDateObject =
                                    newObject.createDateObject;
                            }

                            validateArrayLangField(properties, newObject, lang, "taxes");
                            validateArrayLangField(properties, newObject, lang, "features");

                            properties.status = STATUS_OBJECT.enum.DRAFT;

                            let objectEntity = Object.assign(
                                new ObjectEntity.model({}),
                                properties
                            );
                            objectEntity.save();
                        }
                    }

                    return res.status(200).end();
                } catch (error) {
                    console.log(i - 1);
                    console.log(error);
                    return res.send(error);
                }
            }
        )
    );

    app.get(`${API_OBJECTS_SERVICE}all-objects`, (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                ObjectEntity.model
                    .find({})
                    .exec(
                        (err: any, objectEntities: ObjectEntityInterface[]) => {
                            utilService
                                .convertToDTOWithCallback<
                                    | ObjectEntityObjectDTOInterface
                                    | ObjectEntitySiteDTOInterface
                                    | ObjectEntityPropertyDTOInterface,
                                    ObjectEntityInterface
                                >(objectEntities, ObjectEntity.dto)
                                .then(
                                    (
                                        items: Array<
                                            | ObjectEntityObjectDTOInterface
                                            | ObjectEntitySiteDTOInterface
                                            | ObjectEntityPropertyDTOInterface
                                        >
                                    ) => {
                                        return res.json(items);
                                    }
                                );
                        }
                    );
            }
        )
    );

    /**
     * Создать объект
     * Обязательные параметры:
     *  title - String
     *  category - String
     * Необязательные параметры:
     *  businessStatus - String
     *  amountFinancing - String
     */
    app.post(`${API_OBJECTS_SERVICE}create`, (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                if (!ObjectService.isValidRequestParamsForUpdate(req.body)) {
                    utilService.sendError(
                        res,
                        null,
                        ERROR_TYPE.enum.REQUIRED_EMPTY.value
                    );
                    return;
                }

                let object = {
                    type: req.body.type,
                    category: req.body.categoryId,
                    stateObject: req.body.stateObjectId,
                    address: req.body.address,
                    title: req.body.title,
                    // link: req.body.link,
                    photo: req.body.photo,
                    visualType: req.body.visualType,
                    sumInvestments: req.body.sumInvestments,
                    owner: req.body.owner,
                    contact: req.body.contact,
                    phone: req.body.phone,
                    photos: req.body.photos,
                    photoComments: req.body.photoComments,

                    accessRoads: req.body.accessRoads,
                    separateEntry: req.body.separateEntry,
                    typeOfOwnership: req.body.typeOfOwnership,
                    coords: req.body.coords,
                    color: req.body.color,
                    area: req.body.area,
                    cadastralNumber: req.body.cadastralNumber,
                    dopInfo: req.body.dopInfo,
                    typeArea: req.body.typeArea,
                    weight: req.body.weight,
                    distanceToNN: req.body.distanceToNN,
                    municipalArea: req.body.municipalArea,
                    industry: req.body.industry,
                    gasSupply: req.body.gasSupply,
                    heatSupply: req.body.heatSupply,
                    powerSupply: req.body.powerSupply,
                    waterSupply: req.body.waterSupply,
                    waterDisposal: req.body.waterDisposal,
                    distanceFromRoad: req.body.distanceFromRoad,

                    privileges: req.body.privileges,
                    provisionTerms: req.body.provisionTerms,
                    transportInfrastructureAvailability:
                        req.body.transportInfrastructureAvailability,
                    residentsCount: req.body.residentsCount,
                    realEstateOnSite: req.body.realEstateOnSite,
                    freeAreas: req.body.freeAreas,
                    specialPurpose: req.body.specialPurpose,
                    expandability: req.body.expandability,
                    isInvestSupport: req.body.isInvestSupport,
                    landTenure: req.body.landTenure,
                    landCategory: req.body.landCategory,

                    additionalInvestment: req.body.additionalInvestment,

                    features: req.body.features,
                    taxes: req.body.taxes,
                    site: req.body.site,
                    directionActivity: req.body.directionActivity,

                    cadastralCost: req.body.cadastralCost,
                    rentCost: req.body.rentCost,
                    hazardClass: req.body.hazardClass,
                    restrictions: req.body.restrictions,
                    communicationAndInternet: req.body.communicationAndInternet,
                    taxesField: req.body.taxesField,
                    territorialZones: req.body.territorialZones,

                    externalCode: req.body.externalCode,
                    createDate: req.body.createDate,
                    createDateObject: req.body.createDateObject,
                    nearestCity: req.body.nearestCity,
                    documents: req.body.documents,
                    validityYears: req.body.validityYears,
                    totalArea: req.body.totalArea,
                    possibilityPurchasingObject: req.body.possibilityPurchasingObject,
                    industries: req.body.industries,
                    services: req.body.services,
                    additionalServices: req.body.additionalServices,
                    administrator: req.body.administrator,
                    addressAdministrator: req.body.addressAdministrator,
                    contactAdministrator: req.body.contactAdministrator,
                    time: req.body.time,
                    availabilityFreeCustomZoneRegime: req.body.availabilityFreeCustomZoneRegime,
                    residentCondition: req.body.residentCondition,
                    minInvestCost: req.body.minInvestCost,
                    applicationForm: req.body.applicationForm,
                    geoType: req.body.geoType,
                    layer: req.body.layer,
                };

                if (user.role !== USER_ROLE.enum.ADMIN) {
                    roleGroupService
                        .getAvailableCategoriesByUser(user)
                        .then((items: string[]) => {
                            if (
                                findIndex(
                                    items,
                                    (el) => el === req.body.categoryId
                                ) === -1
                            ) {
                                utilService.sendError(
                                    res,
                                    null,
                                    ERROR_TYPE.enum.PERMISSION_DENIED.value
                                );
                                return;
                            }
                            ObjectService.createObjectEntityAction(
                                res,
                                user,
                                object
                            );
                            return;
                        });
                    return;
                }
                ObjectService.createObjectEntityAction(res, user, object);
                return;
            }
        )
    );

    /**
     * Редактировать объект
     * Обязательные параметры:
     *  title - String
     *  category - String
     * Необязательные параметры:
     *  businessStatus - String
     *  amountFinancing - String
     */
    app.post(`${API_OBJECTS_SERVICE}:id/update`, (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                let id: string = req.params.id;
                if (!ObjectService.isValidRequestParamsForUpdate(req.body)) {
                    console.log('asasdasd', req.body);
                    utilService.sendError(
                        res,
                        null,
                        ERROR_TYPE.enum.REQUIRED_EMPTY.value
                    );
                    return;
                }
                if (!id) {
                    utilService.sendError(res, {
                        error_description: 'Объект не найден',
                    });
                    return;
                }

                ObjectEntity.model
                    .findById(id)
                    .exec((err: any, objectEntity: ObjectEntityInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!user) {
                            utilService.sendError(res, {
                                error_description: 'Объект не найден',
                            });
                            return;
                        }

                        if (user.role !== USER_ROLE.enum.ADMIN) {
                            roleGroupService
                                .getAvailableCategoriesByUser(user)
                                .then((items: string[]) => {
                                    if (
                                        findIndex(
                                            items,
                                            (el) => el === req.body.categoryId
                                        ) === -1 ||
                                        findIndex(
                                            items,
                                            (el) => el === objectEntity.category
                                        ) === -1
                                    ) {
                                        utilService.sendError(
                                            res,
                                            null,
                                            ERROR_TYPE.enum.PERMISSION_DENIED
                                                .value
                                        );
                                        return;
                                    }
                                    ObjectService.updateObjectEntityAction(
                                        res,
                                        objectEntity,
                                        {
                                            type: req.body.type,
                                            category: req.body.categoryId,
                                            stateObject: req.body.stateObjectId,
                                            address: req.body.address,
                                            title: req.body.title,
                                            // link: req.body.link,
                                            photo: req.body.photo,
                                            visualType: req.body.visualType,
                                            sumInvestments:
                                                req.body.sumInvestments,
                                            owner: req.body.owner,
                                            contact: req.body.contact,
                                            phone: req.body.phone,
                                            photos: req.body.photos,
                                            photoComments:
                                                req.body.photoComments,
                                            heating: req.body.heating,
                                            gas: req.body.gas,
                                            accessRoads: req.body.accessRoads,
                                            separateEntry:
                                                req.body.separateEntry,
                                            typeOfOwnership:
                                                req.body.typeOfOwnership,
                                            coords: req.body.coords,
                                            color: req.body.color,
                                            weight: req.body.weight,
                                            area: req.body.area,
                                            cadastralNumber:
                                                req.body.cadastralNumber,
                                            dopInfo: req.body.dopInfo,
                                            typeArea: req.body.typeArea,
                                            status: req.body.status,
                                            distanceToNN: req.body.distanceToNN,
                                            municipalArea:
                                                req.body.municipalArea,
                                            industry: req.body.industry,

                                            gasSupply: req.body.gasSupply,
                                            heatSupply: req.body.heatSupply,
                                            powerSupply: req.body.powerSupply,
                                            waterSupply: req.body.waterSupply,
                                            waterDisposal:
                                                req.body.waterDisposal,
                                            distanceFromRoad:
                                                req.body.distanceFromRoad,

                                            privileges: req.body.privileges,
                                            provisionTerms:
                                                req.body.provisionTerms,
                                            transportInfrastructureAvailability:
                                                req.body
                                                    .transportInfrastructureAvailability,
                                            residentsCount:
                                                req.body.residentsCount,
                                            realEstateOnSite:
                                                req.body.realEstateOnSite,
                                            freeAreas: req.body.freeAreas,
                                            specialPurpose:
                                                req.body.specialPurpose,
                                            expandability:
                                                req.body.expandability,
                                            isInvestSupport:
                                                req.body.isInvestSupport,
                                            landTenure: req.body.landTenure,
                                            landCategory: req.body.landCategory,

                                            features: req.body.features,
                                            taxes: req.body.taxes,
                                            site: req.body.site,
                                            directionActivity: req.body.directionActivity,

                                            additionalInvestment:
                                                req.body.additionalInvestment,

                                            cadastralCost: req.body.cadastralCost,
                                            rentCost: req.body.rentCost,
                                            hazardClass: req.body.hazardClass,
                                            restrictions: req.body.restrictions,
                                            communicationAndInternet: req.body.communicationAndInternet,
                                            taxesField: req.body.taxesField,
                                            territorialZones: req.body.territorialZones,

                                            externalCode: req.body.externalCode,
                                            createDate: req.body.createDate,
                                            createDateObject: req.body.createDateObject,
                                            nearestCity: req.body.nearestCity,
                                            documents: req.body.documents,
                                            validityYears: req.body.validityYears,
                                            totalArea: req.body.totalArea,
                                            possibilityPurchasingObject: req.body.possibilityPurchasingObject,
                                            industries: req.body.industries,
                                            services: req.body.services,
                                            additionalServices: req.body.additionalServices,
                                            administrator: req.body.administrator,
                                            addressAdministrator: req.body.addressAdministrator,
                                            contactAdministrator: req.body.contactAdministrator,
                                            time: req.body.time,
                                            availabilityFreeCustomZoneRegime: req.body.availabilityFreeCustomZoneRegime,
                                            residentCondition: req.body.residentCondition,
                                            minInvestCost: req.body.minInvestCost,
                                            applicationForm: req.body.applicationForm,
                                            geoType: req.body.geoType,
                                            layer: req.body.layer,
                                        }
                                    );
                                });
                            return;
                        }
                        ObjectService.updateObjectEntityAction(
                            res,
                            objectEntity,
                            {
                                type: req.body.type,
                                category: req.body.categoryId,
                                stateObject: req.body.stateObjectId,
                                address: req.body.address,
                                title: req.body.title,
                                // link: req.body.link,
                                photo: req.body.photo,
                                visualType: req.body.visualType,
                                sumInvestments: req.body.sumInvestments,
                                owner: req.body.owner,
                                contact: req.body.contact,
                                phone: req.body.phone,
                                heating: req.body.heating,
                                gas: req.body.gas,
                                accessRoads: req.body.accessRoads,
                                separateEntry: req.body.separateEntry,
                                typeOfOwnership: req.body.typeOfOwnership,
                                coords: req.body.coords,
                                color: req.body.color,
                                weight: req.body.weight,
                                area: req.body.area,
                                cadastralNumber: req.body.cadastralNumber,
                                dopInfo: req.body.dopInfo,
                                typeArea: req.body.typeArea,
                                status: req.body.status,
                                distanceToNN: req.body.distanceToNN,
                                municipalArea: req.body.municipalArea,
                                industry: req.body.industry,
                                photos: req.body.photos,
                                photoComments: req.body.photoComments,

                                gasSupply: req.body.gasSupply,
                                heatSupply: req.body.heatSupply,
                                powerSupply: req.body.powerSupply,
                                waterSupply: req.body.waterSupply,
                                waterDisposal: req.body.waterDisposal,
                                distanceFromRoad: req.body.distanceFromRoad,

                                privileges: req.body.privileges,
                                provisionTerms: req.body.provisionTerms,
                                transportInfrastructureAvailability:
                                    req.body
                                        .transportInfrastructureAvailability,
                                residentsCount: req.body.residentsCount,
                                realEstateOnSite: req.body.realEstateOnSite,
                                freeAreas: req.body.freeAreas,
                                specialPurpose: req.body.specialPurpose,
                                expandability: req.body.expandability,
                                isInvestSupport: req.body.isInvestSupport,
                                landTenure: req.body.landTenure,
                                landCategory: req.body.landCategory,

                                features: req.body.features,
                                taxes: req.body.taxes,
                                site: req.body.site,
                                directionActivity: req.body.directionActivity,

                                additionalInvestment:
                                    req.body.additionalInvestment,

                                cadastralCost: req.body.cadastralCost,
                                rentCost: req.body.rentCost,
                                hazardClass: req.body.hazardClass,
                                restrictions: req.body.restrictions,
                                communicationAndInternet: req.body.communicationAndInternet,
                                taxesField: req.body.taxesField,
                                territorialZones: req.body.territorialZones,

                                externalCode: req.body.externalCode,
                                createDate: req.body.createDate,
                                createDateObject: req.body.createDateObject,
                                nearestCity: req.body.nearestCity,
                                documents: req.body.documents,
                                validityYears: req.body.validityYears,
                                totalArea: req.body.totalArea,
                                possibilityPurchasingObject: req.body.possibilityPurchasingObject,
                                industries: req.body.industries,
                                services: req.body.services,
                                additionalServices: req.body.additionalServices,
                                administrator: req.body.administrator,
                                addressAdministrator: req.body.addressAdministrator,
                                contactAdministrator: req.body.contactAdministrator,
                                time: req.body.time,
                                availabilityFreeCustomZoneRegime: req.body.availabilityFreeCustomZoneRegime,
                                residentCondition: req.body.residentCondition,
                                minInvestCost: req.body.minInvestCost,
                                applicationForm: req.body.applicationForm,
                                geoType: req.body.geoType,
                                layer: req.body.layer,
                            }
                        );
                        return;
                    });
            }
        )
    );

    /**
     * Удалить объект
     */
    app.post(`${API_OBJECTS_SERVICE}:id/remove`, (rq, rs) =>
        authService.checkAuth(
            rq,
            rs,
            (
                user: UserInterface,
                req: core.Request,
                res: core.Response
            ): void => {
                let id = req.params.id;
                ObjectEntity.model
                    .findById(id)
                    .exec((err: any, objectEntity: ObjectEntityInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!objectEntity) {
                            utilService.sendError(res, {
                                error_description: 'Объект не найден',
                            });
                            return;
                        }
                        if (user.role !== USER_ROLE.enum.ADMIN) {
                            roleGroupService
                                .getAvailableCategoriesByUser(user)
                                .then((items: string[]) => {
                                    if (
                                        findIndex(
                                            items,
                                            (el) => el === objectEntity.category
                                        ) === -1
                                    ) {
                                        utilService.sendError(
                                            res,
                                            null,
                                            ERROR_TYPE.enum.PERMISSION_DENIED
                                                .value
                                        );
                                        return;
                                    }
                                    ObjectService.removeObjectEntityAction(
                                        res,
                                        objectEntity
                                    );
                                });
                            return;
                        }
                        ObjectService.removeObjectEntityAction(
                            res,
                            objectEntity
                        );
                    });
            }
        )
    );
};
