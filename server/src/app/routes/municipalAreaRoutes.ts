import { UploadedFile } from 'express-fileupload';
import * as core from 'express-serve-static-core';
import fs from "fs";
import ERROR_TYPE from '../enums/errorType';
import { LanguageEntityInterface } from '../global/interface/language';
import { MunicipalAreaContacts, MunicipalAreaDTOInterface, MunicipalAreaInterface } from '../global/interface/municipalAreaInterface';
import { UserInterface } from '../global/interface/user';
import MunicipalArea from '../models/municipalArea';
import AuthService from '../services/authService';
import { default as UtilService, default as utilService } from '../services/utilService';

const API_CATEGORY_SERVICE: string = '/api/municipal-area-service/';

export default (app: core.Express) => {
    app.get(`${API_CATEGORY_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await MunicipalArea.model.find({}).sort({ "title.RUSSIAN": 1 }).lean();
        return res.json(items);
    })

    /**
     * Получаем список категорий
     * @param {*} app
     */
    app.get(`${API_CATEGORY_SERVICE}list`, (req: core.Request, res: core.Response) => {
        let title: string = req.query.filter;

        let params: any = {};
        if (title) {
            params.title = { $regex: title };
        }

        MunicipalArea.model.find(params).sort({ "title.RUSSIAN": 1 }).lean()
            .exec((err: any, municipalArea: MunicipalAreaInterface[]) => {
                MunicipalArea.model.count(params).lean()
                    .exec((error: any, count: number) => {
                        if (error) {
                            UtilService.sendError(res, error);
                            return;
                        }
                        return UtilService.convertToDTOWithCallback<MunicipalAreaDTOInterface, MunicipalAreaInterface>(municipalArea, MunicipalArea.dto)
                            .then((items: MunicipalAreaDTOInterface[]) => {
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
    app.post(`${API_CATEGORY_SERVICE}create`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let title: LanguageEntityInterface | null = req.body.title;
        if (!title) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let areaContacts: MunicipalAreaContacts[] | null = req.body.areaContacts;
        if (areaContacts && !areaContacts.length) {
            areaContacts = null
        }
        let municipalAreaObject: MunicipalAreaInterface = Object.assign(new MunicipalArea.model(), {
            title,
            areaContacts
        });
        municipalAreaObject.save((err: any, municipalArea: MunicipalAreaInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<MunicipalAreaDTOInterface, MunicipalAreaInterface>(municipalArea, MunicipalArea.dto)
                .then((item: MunicipalAreaDTOInterface) => res.send(item));
        });
    }));

    /**
     * Редактировать категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/update`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let title: LanguageEntityInterface | null = req.body.title;
        if (!title) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let areaContacts: MunicipalAreaContacts[] | null = req.body.areaContacts;
        MunicipalArea.model.findById(id)
            .exec((err: any, municipalArea: MunicipalAreaInterface) => {
                if (err) {
                    UtilService.sendError(res, err);
                    return;
                }
                if (!municipalArea) {
                    UtilService.sendError(res, { error_description: 'Категория не найдена' });
                    return;
                }
                if (title) {
                    municipalArea.title = title;
                }
                if (areaContacts && municipalArea.areaContacts) {
                    municipalArea.areaContacts = areaContacts
                }
                municipalArea.save((error: any, municipalAreaObj: MunicipalAreaInterface) => {
                    if (error) {
                        return UtilService.sendError(res, error);
                    }
                    return UtilService.convertToDTOWithCallback<MunicipalAreaDTOInterface, MunicipalAreaInterface>(municipalAreaObj, MunicipalArea.dto)
                        .then((item: MunicipalAreaDTOInterface) => res.send(item));
                });
            });
    }));

    /**
     * Получить категорию
     */
    app.get(`${API_CATEGORY_SERVICE}:id`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params = {
            _id: id,
        };
        MunicipalArea.model.find(params).lean()
            .exec((err: any, municipalAreas: MunicipalAreaInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!municipalAreas || !municipalAreas.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<MunicipalAreaDTOInterface, MunicipalAreaInterface>(municipalAreas[0], MunicipalArea.dto)
                    .then((item: MunicipalAreaDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        MunicipalArea.model.findById(id)
            .exec(async (err: any, municipalArea: MunicipalAreaInterface) => {
                if (err) {
                    UtilService.sendError(res, err);
                    return;
                }

                MunicipalArea.model.findByIdAndDelete(id)
                    .then(() => res.send());
            });
    }));
};
