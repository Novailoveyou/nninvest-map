import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import ObjectLayer from '../models/objectLayer';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';
import { UserInterface } from '../global/interface/user';
import { LanguageEntityInterface } from '../global/interface/language';
import { ObjectLayerDTOInterface, ObjectLayerInterface } from '../global/interface/objectLayer';

const API_OBJECT_LAYER_SERVICE: string = '/api/object-layer-service/';

export default (app: core.Express) => {
    app.get(`${API_OBJECT_LAYER_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await ObjectLayer.model.find({}).lean();
        return res.json(items);
    })

    /**
     * Получаем список категорий
     * @param {*} app
     */
    app.get(`${API_OBJECT_LAYER_SERVICE}list`, (req: core.Request, res: core.Response) => {        
        let title: string = req.query.filter as string;
        
        let params: any = { };
        if (title) {
            params.title = { $regex: title };
        }

        ObjectLayer.model.find(params).lean()
            .exec((err: any, objectLayer: ObjectLayerInterface[]) => {
                ObjectLayer.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        UtilService.sendError(res, error);
                                        return;
                                    }
                                    return UtilService.convertToDTOWithCallback<ObjectLayerDTOInterface, ObjectLayerInterface>(objectLayer, ObjectLayer.dto)
                                        .then((items: ObjectLayerDTOInterface[]) => {
                                            res.send({
                                                items,
                                                totalCount: count,
                                            });
                                        });
                                });
            });
    });

    /**
     * Создать категорию
     */
    app.post(`${API_OBJECT_LAYER_SERVICE}create`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let title: LanguageEntityInterface | null = req.body.title;
        if (!title) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let objectLayerObject: ObjectLayerInterface = Object.assign(new ObjectLayer.model(), {
            title,
        });
        objectLayerObject.save((err: any, objectLayer: ObjectLayerInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<ObjectLayerDTOInterface, ObjectLayerInterface>(objectLayer, ObjectLayer.dto)
                .then((item: ObjectLayerDTOInterface) => res.send(item));
        });
    }));

    /**
     * Редактировать категорию
     */
    app.post(`${API_OBJECT_LAYER_SERVICE}:id/update`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let title: LanguageEntityInterface | null = req.body.title;

        if (!title) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        ObjectLayer.model.findById(id)
                            .exec((err: any, objectLayer: ObjectLayerInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!objectLayer) {
                                    UtilService.sendError(res, { error_description: 'Категория не найдена' });
                                    return;
                                }
                                if (title) {
                                    objectLayer.title = title;
                                }
                                objectLayer.save((error: any, objectLayerObj: ObjectLayerInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<ObjectLayerDTOInterface, ObjectLayerInterface>(objectLayerObj, ObjectLayer.dto)
                                        .then((item: ObjectLayerDTOInterface) => res.send(item));
                                });
                            });
    }));

    /**
     * Получить категорию
     */
    app.get(`${API_OBJECT_LAYER_SERVICE}:id`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params = {
            _id: id,
        };
        ObjectLayer.model.find(params).lean()
            .exec((err: any, objectLayers: ObjectLayerInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!objectLayers || !objectLayers.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<ObjectLayerDTOInterface, ObjectLayerInterface>(objectLayers[0], ObjectLayer.dto)
                    .then((item: ObjectLayerDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_OBJECT_LAYER_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        ObjectLayer.model.findById(id)
                            .exec(async (err: any, objectLayer: ObjectLayerInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                ObjectLayer.model.findByIdAndDelete(id)
                                    .then(() => res.send());
                            });
    }));
};
