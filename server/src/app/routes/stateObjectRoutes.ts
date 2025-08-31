import * as core from 'express-serve-static-core';
import BaseStatusClass from '../enums/baseStatus';
import ERROR_TYPE from '../enums/errorType';
import LanguageEntityClass from '../enums/language';
import { LanguageEntityInterface } from '../global/interface/language';
import { StateObjectDTOInterface, StateObjectInterface } from '../global/interface/stateObject';
import { UserInterface } from '../global/interface/user';
import StateObjectClass from '../models/stateObject';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';

const API_STATE_OBJECT_SERVICE: string = '/api/state-object-service/';

export default (app: core.Express) => {
    /**
     * Получить список состояний объекта
     * Обязательные параметры:
     *  pageSize - Integer
     *  pageNo - Integer
     */
    app.get(`${API_STATE_OBJECT_SERVICE}list`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number | null = req.query.pageNo ? parseInt(req.query.pageNo, 10) : null;
        let language: string = req.query.language;
        let searchString: string | null = req.query.searchString;
        if (pageSize === null || pageNo === null || !language) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: any = {};
        if (searchString) {
            params[`title.${language}`] = new RegExp(searchString, 'i');
        }
        StateObjectClass.model.find(params)
            .sort({ [`title.${language}`]: 1 })
            .limit(pageSize)
            .skip(pageSize * pageNo)
            .lean()
            .exec((err: any, stateObjects: StateObjectInterface[]) => {
                if (err) {
                    UtilService.sendError(res, err);
                    return;
                }
                StateObjectClass.model.count({}).lean()
                                        .exec((error: any, count: number) => {
                                            if (error) {
                                                UtilService.sendError(res, error);
                                                return;
                                            }
                                            return UtilService.convertToDTOWithCallback<StateObjectDTOInterface, StateObjectInterface>(stateObjects, StateObjectClass.dto)
                                                .then((items: StateObjectDTOInterface) => {
                                                    res.send({
                                                        items,
                                                        totalCount: count,
                                                    });
                                                });
                                        });
            });
    }));

    /**
     * Получить одно состояние объекта
     */
    app.get(`${API_STATE_OBJECT_SERVICE}:id`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params = {
            _id: id,
        };
        StateObjectClass.model.find(params).lean()
            .exec((err: any, stateObjects: StateObjectInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!stateObjects || !stateObjects.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<StateObjectDTOInterface, StateObjectInterface>(stateObjects[0], StateObjectClass.dto)
                    .then((item: StateObjectDTOInterface) => res.send(item));
            });
    }));

    /**
     * Создать состояние объекта
     * Обязательные параметры:
     *  title - String
     */
    app.post(`${API_STATE_OBJECT_SERVICE}create`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let title: LanguageEntityInterface | null = req.body.title;
        if (!title || !title[LanguageEntityClass.DEFAULT_LANGUAGE]) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let stateObject: StateObjectInterface = Object.assign(new StateObjectClass.model(), {
            title,
            status: BaseStatusClass.enum.ACTIVE,
        });
        stateObject.save((err: any, roleGroup: StateObjectInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<StateObjectDTOInterface, StateObjectInterface>(roleGroup, StateObjectClass.dto)
                .then((item: StateObjectDTOInterface) => res.send(item));
        });
    }));

    /**
     * Редактировать состояние объекта
     * Обязательные параметры:
     */
    app.post(`${API_STATE_OBJECT_SERVICE}:id/update`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let title: LanguageEntityInterface | null = req.body.title;
        let status: string | null = req.body.status;
        if (!title || !status) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        StateObjectClass.model.findById(id)
                                .exec((err: any, stateObject: StateObjectInterface) => {
                                    if (err) {
                                        UtilService.sendError(res, err);
                                        return;
                                    }
                                    if (!stateObject) {
                                        UtilService.sendError(res, { error_description: 'Состояние объекта не найдено' });
                                        return;
                                    }
                                    if (title) {
                                        stateObject.title = title;
                                    }
                                    if (status) {
                                        stateObject.status = status;
                                    }
                                    stateObject.save((error: any, roleGroup: StateObjectInterface) => {
                                        if (error) {
                                            return UtilService.sendError(res, error);
                                        }
                                        return UtilService.convertToDTOWithCallback<StateObjectDTOInterface, StateObjectInterface>(roleGroup, StateObjectClass.dto)
                                            .then((item: StateObjectDTOInterface) => res.send(item));
                                    });
                                });
    }));

    /**
     * Удалить состояние объекта
     */
    app.post(`${API_STATE_OBJECT_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        StateObjectClass.model.findById(id)
                                .exec((err: any, stateObject: StateObjectInterface) => {
                                    if (err) {
                                        UtilService.sendError(res, err);
                                        return;
                                    }
                                    stateObject.remove((error) => {
                                        if (error) {
                                            return UtilService.sendError(res, error);
                                        }
                                        return res.send(true);
                                    });
                                });
    }));
};
