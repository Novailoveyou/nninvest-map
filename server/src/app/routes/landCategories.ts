import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import LandCategory from '../models/landCategory';
import { LandCategoryDTOInterface, LandCategoryInterface } from '../global/interface/landCategory';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';
import { UserInterface } from '../global/interface/user';
import { LanguageEntityInterface } from '../global/interface/language';

const API_CATEGORY_SERVICE: string = '/api/land-categories-service/';

export default (app: core.Express) => {
    app.get(`${API_CATEGORY_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await LandCategory.model.find({}).lean();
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

        LandCategory.model.find(params).lean()
            .exec((err: any, landCategories: LandCategoryInterface[]) => {
                LandCategory.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        UtilService.sendError(res, error);
                                        return;
                                    }
                                    return UtilService.convertToDTOWithCallback<LandCategoryDTOInterface, LandCategoryInterface>(landCategories, LandCategory.dto)
                                        .then((items: LandCategoryDTOInterface[]) => {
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
        let landCategoryObj: LandCategoryInterface = Object.assign(new LandCategory.model(), {
            title,
        });
        landCategoryObj.save((err: any, landCategory: LandCategoryInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<LandCategoryDTOInterface, LandCategoryInterface>(landCategory, LandCategory.dto)
                .then((item: LandCategoryDTOInterface) => res.send(item));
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
        LandCategory.model.findById(id)
                            .exec((err: any, landCategory: LandCategoryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!landCategory) {
                                    UtilService.sendError(res, { error_description: 'Земельная категория не найдена' });
                                    return;
                                }
                                if (title) {
                                    landCategory.title = title;
                                }
                                landCategory.save((error: any, landCategoryObj: LandCategoryInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<LandCategoryDTOInterface, LandCategoryInterface>(landCategoryObj, LandCategory.dto)
                                        .then((item: LandCategoryDTOInterface) => res.send(item));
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
        LandCategory.model.find(params).lean()
            .exec((err: any, landCategories: LandCategoryInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!landCategories || !landCategories.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<LandCategoryDTOInterface, LandCategoryInterface>(landCategories[0], LandCategory.dto)
                    .then((item: LandCategoryDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        LandCategory.model.findById(id)
                            .exec(async (err: any, landCategory: LandCategoryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                LandCategory.model.findByIdAndDelete(id)
                                    .then(() => res.send());
                            });
    }));
};
