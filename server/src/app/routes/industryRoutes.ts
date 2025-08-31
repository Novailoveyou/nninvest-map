import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import Industry from '../models/infustry';
import { IndustryDTOInterface, IndustryInterface } from '../global/interface/industry';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';
import { UserInterface } from '../global/interface/user';
import { LanguageEntityInterface } from '../global/interface/language';

const API_CATEGORY_SERVICE: string = '/api/industries-service/';

export default (app: core.Express) => {
    app.get(`${API_CATEGORY_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await Industry.model.find({}).lean();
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

        Industry.model.find(params).lean()
            .exec((err: any, industries: IndustryInterface[]) => {
                Industry.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        UtilService.sendError(res, error);
                                        return;
                                    }
                                    return UtilService.convertToDTOWithCallback<IndustryDTOInterface, IndustryInterface>(industries, Industry.dto)
                                        .then((items: IndustryDTOInterface[]) => {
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
        let industryObj: IndustryInterface = Object.assign(new Industry.model(), {
            title,
        });
        industryObj.save((err: any, industry: IndustryInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<IndustryDTOInterface, IndustryInterface>(industry, Industry.dto)
                .then((item: IndustryDTOInterface) => res.send(item));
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
        Industry.model.findById(id)
                            .exec((err: any, industry: IndustryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!industry) {
                                    UtilService.sendError(res, { error_description: 'Категория не найдена' });
                                    return;
                                }
                                if (title) {
                                    industry.title = title;
                                }
                                industry.save((error: any, industryObj: IndustryInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<IndustryDTOInterface, IndustryInterface>(industryObj, Industry.dto)
                                        .then((item: IndustryDTOInterface) => res.send(item));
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
        Industry.model.find(params).lean()
            .exec((err: any, industries: IndustryInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!industries || !industries.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<IndustryDTOInterface, IndustryInterface>(industries[0], Industry.dto)
                    .then((item: IndustryDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        Industry.model.findById(id)
                            .exec(async (err: any, industry: IndustryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                Industry.model.findByIdAndDelete(id)
                                    .then(() => res.send());
                            });
    }));
};
