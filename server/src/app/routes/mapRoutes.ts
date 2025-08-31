import { ObjectEntityObjectDTOInterface, ObjectEntitySiteDTOInterface, ObjectEntityPropertyDTOInterface, ObjectEntityInterface } from './../global/interface/objectEntity';
import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import { SharedMapDTOInterface, SharedMapInterface } from '../global/interface/sharedMap';
import SharedMapClass from '../models/sharedMap';
import UtilService from '../services/utilService';
import ObjectEntity from '../models/objectEntity';
import roleGroupService from '../services/roleGroupService';
import { findIndex } from 'lodash';

const API_MAP_SERVICE: string = '/api/map-service/';

export default (app: core.Express) => {
    /**
     * Создать ссылку для расшаривания карты
     */
    app.post(`${API_MAP_SERVICE}create-shared`, (req, res) => {
        SharedMapClass.model.find({
            zoom: req.body.zoom,
            lat: req.body.lat,
            lng: req.body.lng,
            categories: req.body.categories,
            region: req.body.region,
            selectBaseLayer: req.body.selectBaseLayer,
            selectLayer: req.body.selectLayer,
        })
            .exec((err: any, sharedMaps: SharedMapInterface[]) => {
                if (err) {
                    UtilService.sendError(res, err);
                    return;
                }
                if (!!sharedMaps && !!sharedMaps.length) {
                    return res.send(sharedMaps[0]._id);
                }
                let sharedMap: SharedMapInterface = Object.assign(new SharedMapClass.model(), {
                    zoom: req.body.zoom,
                    lat: req.body.lat,
                    lng: req.body.lng,
                    categories: req.body.categories,
                    region: req.body.region,
                    selectLayer: req.body.selectLayer,
                    selectBaseLayer: req.body.selectBaseLayer,
                });
                return sharedMap.save((error: any, roleGroup: SharedMapInterface) => {
                    if (error) {
                        return UtilService.sendError(res, error);
                    }
                    return res.send(roleGroup._id);
                });
            });
    });


     /**
     * Получить один объект
     */
    app.get(`${API_MAP_SERVICE}object/:id`, (req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        ObjectEntity.model.find({
            _id: id,
        }).lean()
            .exec((err: any, objectEntity: any[]) => {
                // console.log("objectEntity", objectEntity)
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!objectEntity || !objectEntity.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }

                return UtilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface, ObjectEntityInterface>(objectEntity[0], ObjectEntity.dto)
                    .then((item: ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface) => {
                        return res.send(item);
                    });
            });
    });

    /**
     * Получить один объект
     */
    app.get(`${API_MAP_SERVICE}:id`, (req, res) => {
        let id: string = req.params.id;
        // ObjectEntity.model.find({
        //     _id: id,
        // })
        //     .exec((err: any, objectEntity: any[]) => {
        //         // console.log("objectEntity", objectEntity)
        //         if (err) {
        //             return UtilService.sendError(res, err);
        //         }
        //         if (!objectEntity || !objectEntity.length) {
        //             return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
        //         }

        //         return UtilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface, ObjectEntityInterface>(objectEntity[0], ObjectEntity.dto)
        //             .then((item: ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface) => {
        //                 // console.log("item", item)
        //                 return res.send(item);
        //             });
        //     });
        SharedMapClass.model.find({
            _id: id,
        }).lean()
            .exec((err: any, sharedMap: SharedMapInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!sharedMap || !sharedMap.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<SharedMapDTOInterface, SharedMapInterface>(sharedMap[0], SharedMapClass.dto)
                    .then((item: SharedMapDTOInterface) => res.send(item));
            });
    });
};
