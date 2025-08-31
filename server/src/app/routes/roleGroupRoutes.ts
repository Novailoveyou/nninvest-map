import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import { CategoryDTOInterface, CategoryInterface } from '../global/interface/category';
import { RoleGroupDTOInterface, RoleGroupInterface } from '../global/interface/roleGroup';
import { UserInterface } from '../global/interface/user';
import Category from '../models/category';
import RoleGroup from '../models/roleGroup';
import User from '../models/user';
import authService from '../services/authService';
import utilService from '../services/utilService';

const API_ROLE_GROUP_SERVICE: string = '/api/role-group-service/';

interface ListParamsInterface {
    title?: string | RegExp;
}

export default (app: core.Express) => {

    /**
     * Получить список ролевых групп
     * Обязательные параметры:
     *  pageSize - Integer
     *  pageNo - Integer
     */
    app.get(`${API_ROLE_GROUP_SERVICE}list`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number | null = req.query.pageNo ? parseInt(req.query.pageNo, 10) : null;
        let searchString: string | null = req.query.searchString ? decodeURIComponent(req.query.searchString) : null;
        if (pageSize === null || pageNo === null) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: ListParamsInterface = {};
        if (searchString) {
            params.title = new RegExp(searchString, 'i');
        }
        RoleGroup.model.find(params)
            .sort({ title: 1 })
            .limit(pageSize)
            .skip(pageSize * pageNo)
            .lean()
            .exec((err: any, roleGroups: RoleGroupInterface[]) => {
                if (err) {
                    utilService.sendError(res, err);
                    return;
                }
                RoleGroup.model.count(params).lean()
                                .exec((error: any, count: number) => {
                                    if (error) {
                                        utilService.sendError(res, error);
                                        return;
                                    }
                                    return utilService.convertToDTOWithCallback<RoleGroupDTOInterface, RoleGroupInterface>(roleGroups, RoleGroup.dto)
                                        .then((items: RoleGroupDTOInterface) => {
                                            res.send({
                                                items,
                                                totalCount: count,
                                            });
                                        });
                                });
            });
    }));

    /**
     * Получить одну ролевую группу
     */
    app.get(`${API_ROLE_GROUP_SERVICE}:id`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params = {
            _id: id,
        };
        RoleGroup.model.find(params).lean()
            .exec((err: any, roleGroups: RoleGroupInterface[]) => {
                if (err) {
                    return utilService.sendError(res, err);
                }
                if (!roleGroups || !roleGroups.length) {
                    return utilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return utilService.convertToDTOWithCallback<RoleGroupDTOInterface, RoleGroupInterface>(roleGroups[0], RoleGroup.dto)
                    .then((item: RoleGroupDTOInterface) => res.send(item));
            });
    }));

    /**
     * Создать ролевую группу
     * Обязательные параметры:
     *  title - String
     *  categoryIds - Array<String>
     */
    app.post(`${API_ROLE_GROUP_SERVICE}create`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let categoryIds: string[] | null | undefined = req.body.categoryIds;
        let title: string | null = req.body.title;
        if (!title || !categoryIds || !categoryIds.length) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let roleGroup: RoleGroupInterface = Object.assign(new RoleGroup.model(), {
            title,
        });
        let array: string[] = [];
        if (!!categoryIds && !!categoryIds.length) {
            array = array.concat(categoryIds);
        }
        utilService.getEntityByIds<CategoryDTOInterface, CategoryInterface>(array, Category.model, Category.minDto)
            .then((items: CategoryDTOInterface[]) => {
                if (!items || !items.length) {
                    utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
                    return;
                }
                roleGroup.categoryIds = items.map(el => el.id ? el.id : '')
                                             .filter(el => !!el);
                roleGroup.save((err: any, roleGroupSave: RoleGroupInterface) => {
                    if (err) {
                        return utilService.sendError(res, err);
                    }
                    return utilService.convertToDTOWithCallback<RoleGroupDTOInterface, RoleGroupInterface>(roleGroupSave, RoleGroup.dto)
                        .then((item: RoleGroupDTOInterface) => res.send(item));
                });
            })
            .catch((error: any) => utilService.sendError(res, error));
    }));

    /**
     * Редактировать ролевую группу
     * Обязательные параметры:
     *  title - String
     *  categoryIds - Array<String>
     */
    app.post(`${API_ROLE_GROUP_SERVICE}:id/update`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let categoryIds: string[] | null | undefined = req.body.categoryIds;
        let title: string | null = req.body.title;
        if (!title || !categoryIds || !categoryIds.length) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        RoleGroup.model.findById(id)
                        .exec((err: any, roleGroup: RoleGroupInterface) => {
                            if (err) {
                                utilService.sendError(res, err);
                                return;
                            }
                            if (!roleGroup) {
                                utilService.sendError(res, { error_description: 'Ролевая группа не найдена' });
                                return;
                            }
                            if (title) {
                                roleGroup.title = title;
                            }
                            let array: string[] = [];
                            if (!!categoryIds && !!categoryIds.length) {
                                array = array.concat(categoryIds);
                            }
                            utilService.getEntityByIds<CategoryDTOInterface, CategoryInterface>(array, Category.model, Category.minDto)
                                .then((items: CategoryDTOInterface[]) => {
                                    if (!items || !items.length) {
                                        utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
                                        return;
                                    }
                                    roleGroup.categoryIds = items.map(el => el.id ? el.id : '')
                                                                .filter(el => !!el);
                                    roleGroup.save((error: any, roleGroupSave: RoleGroupInterface) => {
                                        if (error) {
                                            return utilService.sendError(res, error);
                                        }
                                        return utilService.convertToDTOWithCallback<RoleGroupDTOInterface, RoleGroupInterface>(roleGroupSave, RoleGroup.dto)
                                            .then((item: RoleGroupDTOInterface) => res.send(item));
                                    });
                                })
                                .catch((error: any) => utilService.sendError(res, error));
                        });
    }));

    /**
     * Удалить ролевую группу
     */
    app.post(`${API_ROLE_GROUP_SERVICE}:id/remove`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        RoleGroup.model
            .findById(id)
            .then((roleGroup: RoleGroupInterface) => {
                if (!user) {
                    utilService.sendError(res, { error_description: 'Ролевая группа не найдена' });
                    return;
                }
                return roleGroup;
            })
            .then((roleGroup: RoleGroupInterface) => {
                User.model.find({ roleGroup: roleGroup._id.toString() })
                    .then((users: UserInterface[]) => {
                        if (users && users.length) {
                            utilService.sendError(res, { error_description: 'Невозможно удалить ролевую группу, в которую входит хотя бы один пользователь' });
                            return;
                        }
                        if (!roleGroup) {
                            return;
                        }
                        roleGroup
                            .remove((err: any) => {
                                if (err) {
                                    return utilService.sendError(res, err);
                                }
                                return res.send({ message: 'Ролевая группа успешно удалена' });
                            });
                    });
            })
            .catch((err: any) => utilService.sendError(res, err));
    }));
};
