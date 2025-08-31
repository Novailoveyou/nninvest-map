import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import LandTenure from '../models/landTenure';
import { LandTenureDTOInterface, LandTenureInterface } from '../global/interface/landTenure';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';
import { UserInterface } from '../global/interface/user';
import { LanguageEntityInterface } from '../global/interface/language';

const API_CATEGORY_SERVICE: string = '/api/land-tenures-service/';

export default (app: core.Express) => {
    app.get(`${API_CATEGORY_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await LandTenure.model.find({}).lean();
        return res.json(items);
    });

    /**
     * Получаем список категорий
     * @param {*} app
     */
    app.get(`${API_CATEGORY_SERVICE}list`, (req: core.Request, res: core.Response) => {
        let title: string = req.query.filter;
        
        let params: any = { };
        if (title) {
            params.title = { $regex: title };
        }

        LandTenure.model.find(params).lean()
            .exec((err: any, landTenures: LandTenureInterface[]) => {
                LandTenure.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        UtilService.sendError(res, error);
                                        return;
                                    }
                                    return UtilService.convertToDTOWithCallback<LandTenureDTOInterface, LandTenureInterface>(landTenures, LandTenure.dto)
                                        .then((items: LandTenureDTOInterface[]) => {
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
        let landTenureObj: LandTenureInterface = Object.assign(new LandTenure.model(), {
            title,
        });
        landTenureObj.save((err: any, landTenure: LandTenureInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<LandTenureDTOInterface, LandTenureInterface>(landTenure, LandTenure.dto)
                .then((item: LandTenureDTOInterface) => res.send(item));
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
        LandTenure.model.findById(id)
                            .exec((err: any, landTenure: LandTenureInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!landTenure) {
                                    UtilService.sendError(res, { error_description: 'Вид права владения землей не найден' });
                                    return;
                                }
                                if (title) {
                                    landTenure.title = title;
                                }
                                landTenure.save((error: any, landTenureObj: LandTenureInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<LandTenureDTOInterface, LandTenureInterface>(landTenureObj, LandTenure.dto)
                                        .then((item: LandTenureDTOInterface) => res.send(item));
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
        LandTenure.model.find(params).lean()
            .exec((err: any, landTenures: LandTenureInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!landTenures || !landTenures.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<LandTenureDTOInterface, LandTenureInterface>(landTenures[0], LandTenure.dto)
                    .then((item: LandTenureDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        LandTenure.model.findById(id)
                            .exec(async (err: any, landTenure: LandTenureInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                LandTenure.model.findByIdAndDelete(id)
                                    .then(() => res.send());
                            });
    }));
};
