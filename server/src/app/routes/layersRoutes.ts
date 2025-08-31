import axios from 'axios';
import * as core from 'express-serve-static-core';
import { values } from 'lodash';
import BaseStatusClass from '../enums/baseStatus';
import ERROR_TYPE from '../enums/errorType';
import LanguageEntityClass from '../enums/language';
import STATUS_OBJECT from '../enums/statusObject';
import { LanguageEntityInterface } from '../global/interface/language';
import { AvailableLanguagesInterface, LayersDTOInterface, LayersInterface } from '../global/interface/layers';
import { UserInterface } from '../global/interface/user';
import LayersClass from '../models/layers';
import authService from '../services/authService';
import utilService from '../services/utilService';

const API_LAYERS_SERVICE: string = '/api/layers-service/';

export default (app: core.Express) => {

    /**
     * Получить список слоёв
     * Обязательные параметры:
     *  pageSize - Integer
     *  pageNo - Integer
     */
    app.get(`${API_LAYERS_SERVICE}list`, (rq, rs) => authService.getUser(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number | null = req.query.pageNo === null ? null : parseInt(req.query.pageNo, 10);
        let searchString: string | null | undefined = req.query.searchString;
        let status: string = req.query.status;
        let language: string = req.query.language;
        if (pageSize === null || pageNo === null) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: any = {};
        if (status || !user) {
            params.status = !!user ? status : STATUS_OBJECT.enum.ACTIVE;
        }
        if (language) {
            params[`availableLanguages.${language}`] = true;
        }
        let queryParams: any[] = [];
        if (!!searchString) {
            values(LanguageEntityClass.enum)
                .forEach((item: any) => {
                    queryParams.push({ [`title.${item}`]: searchString ? new RegExp(searchString, 'i') : '' });
                });
        }
        let query = LayersClass.model.find(params);
        if (queryParams.length) {
            query = query.or(queryParams);
        }

        query.limit(pageSize)
            .skip(pageSize * pageNo)
            .lean()
            .exec((err: any, layers: LayersInterface[]) => {
                if (err) {
                    utilService.sendError(res, err);
                    return;
                }
                LayersClass.model.count(params).lean()
                                    .exec((error: any, count: number) => {
                                        if (error) {
                                            return utilService.sendError(res, error);
                                        }
                                        return utilService.convertToDTOWithCallback<LayersDTOInterface, LayersInterface>(layers, LayersClass.dto)
                                            .then((items: LayersDTOInterface[]) => {
                                                res.send({
                                                    items,
                                                    totalCount: count,
                                                });
                                            });
                                    });
            });
    }));

    /**
     * Создать слой
     */
    app.post(`${API_LAYERS_SERVICE}create`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let title: LanguageEntityInterface = req.body.title;
        let availableLanguages: AvailableLanguagesInterface = req.body.availableLanguages;
        let url: string = req.body.url;
        let layers: string[] = req.body.layers;
        let format: string = req.body.format;
        let version: string = req.body.version;
        let srs: string = req.body.srs;
        if (!title || !availableLanguages || !url || !version) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }

        let layer: LayersInterface = Object.assign(new LayersClass.model(), {
            title,
            availableLanguages,
            url,
            layers,
            format,
            version,
            srs,
            status: BaseStatusClass.enum.ACTIVE,
        });
        layer.save((err: any, layerSave: LayersInterface) => {
            if (err) {
                return utilService.sendError(res, err);
            }
            return utilService.convertToDTOWithCallback<LayersDTOInterface, LayersInterface>(layerSave, LayersClass.dto)
                .then((item: LayersDTOInterface) => res.send(item));
        });
    }));

    /**
     * Обновить слой
     */
    app.post(`${API_LAYERS_SERVICE}:id/update`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let title: LanguageEntityInterface = req.body.title;
        let availableLanguages: AvailableLanguagesInterface = req.body.availableLanguages;
        let url: string = req.body.url;
        let layers: string[] = req.body.layers;
        let format: string = req.body.format;
        let srs: string = req.body.srs;
        let version: string = req.body.version;
        let status: string = req.body.status;
        if (!title || !availableLanguages || !url || !version) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        LayersClass.model.findById(id)
                            .exec((err: any, layer: LayersInterface) => {
                                if (err) {
                                    utilService.sendError(res, err);
                                    return;
                                }
                                if (!layer) {
                                    utilService.sendError(res, { error_description: 'Слой не найден' });
                                    return;
                                }
                                let changeLayer: LayersInterface = Object.assign(layer, {
                                    title,
                                    status,
                                    availableLanguages,
                                    url,
                                    layers,
                                    format,
                                    version,
                                    srs,
                                });
                                changeLayer.save((error: any, layerSave: LayersInterface) => {
                                    if (error) {
                                        return utilService.sendError(res, error);
                                    }
                                    return utilService.convertToDTOWithCallback<LayersDTOInterface, LayersInterface>(layerSave, LayersClass.dto)
                                        .then((item: LayersDTOInterface) => res.send(item));
                                });
                            });
    }));

    /**
     * Получить слой
     */
    app.get(`${API_LAYERS_SERVICE}:id`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        LayersClass.model.findById(id).lean()
                            .exec((err: any, layer: LayersInterface) => {
                                if (err) {
                                    utilService.sendError(res, err);
                                    return;
                                }
                                if (!layer) {
                                    utilService.sendError(res, { error_description: 'Слой не найден' });
                                    return;
                                }
                                return utilService.convertToDTOWithCallback<LayersDTOInterface, LayersInterface>(layer, LayersClass.dto)
                                    .then((item: LayersDTOInterface) => res.send(item));
                            });
    }));

    /**
     * Удалить слой
     */
    app.post(`${API_LAYERS_SERVICE}:id/remove`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        LayersClass.model.findById(id)
                            .exec((err: any, layer: LayersInterface) => {
                                if (err) {
                                    utilService.sendError(res, err);
                                    return;
                                }
                                if (!layer) {
                                    utilService.sendError(res, { error_description: 'Слой не найден' });
                                    return;
                                }
                                layer.remove((error) => {
                                    if (error) {
                                        return utilService.sendError(res, error);
                                    }
                                    return res.send({ message: 'Слой успешно удалён' });
                                });
                            });
    }));

    /**
     * Получить данные по слою
     */
    app.post(`${API_LAYERS_SERVICE}info`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let url: string = req.body.url;
        let version: string = req.body.version;
        if (!version) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        const errorText: string = '404: Страница не найдена';
        axios.get(`${url}`, {
            params: {
                version,
                service: 'WMS',
                request: 'GetCapabilities',
            },
        })
            .then((response: any) => {
                if (response.data.indexOf(errorText) > -1) {
                    utilService.sendError(res, { error_description: 'Слой не найден' });
                } else {
                    res.send(response.data);
                }
            })
            .catch(() => {
                utilService.sendError(res, { error_description: 'Слой не найден' });
            });
    }));
};
