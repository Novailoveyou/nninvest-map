import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import TypeOfOwnership from '../models/typeOfOwnership';
import { TypeOfOwnershipDTOInterface, TypeOfOwnershipInterface } from '../global/interface/typeOfOwnership';
import AuthService from '../services/authService';
import UtilService from '../services/utilService';
import { UserInterface } from '../global/interface/user';
import { LanguageEntityInterface } from '../global/interface/language';

const API_CATEGORY_SERVICE: string = '/api/type-of-ownerships-service/';

export default (app: core.Express) => {
    app.get(`${API_CATEGORY_SERVICE}available`, async (req: core.Request, res: core.Response) => {
        const items = await TypeOfOwnership.model.find({}).lean();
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

        TypeOfOwnership.model.find(params).lean()
            .exec((err: any, typeOfOwnerships: TypeOfOwnershipInterface[]) => {
                TypeOfOwnership.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        UtilService.sendError(res, error);
                                        return;
                                    }
                                    return UtilService.convertToDTOWithCallback<TypeOfOwnershipDTOInterface, TypeOfOwnershipInterface>(typeOfOwnerships, TypeOfOwnership.dto)
                                        .then((items: TypeOfOwnershipDTOInterface[]) => {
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
        let typeOfOwnershipObj: TypeOfOwnershipInterface = Object.assign(new TypeOfOwnership.model(), {
            title,
        });
        typeOfOwnershipObj.save((err: any, typeOfOwnership: TypeOfOwnershipInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<TypeOfOwnershipDTOInterface, TypeOfOwnershipInterface>(typeOfOwnership, TypeOfOwnership.dto)
                .then((item: TypeOfOwnershipDTOInterface) => res.send(item));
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
        TypeOfOwnership.model.findById(id)
                            .exec((err: any, typeOfOwnership: TypeOfOwnershipInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!typeOfOwnership) {
                                    UtilService.sendError(res, { error_description: 'Форма собственности не найдена' });
                                    return;
                                }
                                if (title) {
                                    typeOfOwnership.title = title;
                                }
                                typeOfOwnership.save((error: any, typeOfOwnershipObj: TypeOfOwnershipInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<TypeOfOwnershipDTOInterface, TypeOfOwnershipInterface>(typeOfOwnershipObj, TypeOfOwnership.dto)
                                        .then((item: TypeOfOwnershipDTOInterface) => res.send(item));
                                });
                            });
    }));

    /**
     * Получить категорию
     */
    app.get(`${API_CATEGORY_SERVICE}:id`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        console.log("🚀 ~ file: typeOfOwnershipRoutes.ts ~ line 109 ~ app.get ~ id", id)
        let params = {
            _id: id,
        };
        TypeOfOwnership.model.find(params).lean()
            .exec((err: any, typeOfOwnerships: TypeOfOwnershipInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!typeOfOwnerships || !typeOfOwnerships.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<TypeOfOwnershipDTOInterface, TypeOfOwnershipInterface>(typeOfOwnerships[0], TypeOfOwnership.dto)
                    .then((item: TypeOfOwnershipDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        TypeOfOwnership.model.findById(id)
                            .exec(async (err: any, typeOfOwnership: TypeOfOwnershipInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                TypeOfOwnership.model.findByIdAndDelete(id)
                                    .then(() => res.send());
                            });
    }));
};
