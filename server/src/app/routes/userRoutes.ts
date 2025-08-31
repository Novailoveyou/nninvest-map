import * as core from 'express-serve-static-core';
import BaseStatusClass from '../enums/baseStatus';
import ERROR_TYPE from '../enums/errorType';
import SortDirectionsClass from '../enums/sortDirections';
import USER_ROLE from '../enums/userRole';
import { UserDTOInterface, UserInterface } from '../global/interface/user';
import User from '../models/user';
import authService from '../services/authService';
import utilService from '../services/utilService';

const API_USER_SERVICE: string = '/api/user-service/';

interface ListParamsInterface {
    role?: string;
    _id?: string;
    secondName?: RegExp;
    status?: string;
}

export default (app: core.Express) => {

    /**
     * Получить список операторов
     * Обязательные параметры:
     *  pageSize - Integer
     *  pageNo - Integer
     */
    app.get(`${API_USER_SERVICE}operators/list`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number | null = req.query.pageNo ? parseInt(req.query.pageNo, 10) : null;
        let searchString: string | null | undefined = req.query.searchString;
        let sortDirection: string = req.query.sortDirection;
        let showRemove: boolean | null = req.query.showRemove;
        if (pageSize === null || pageNo === null) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: ListParamsInterface = {
            role: USER_ROLE.enum.OPERATOR,
        };
        if (searchString) {
            params.secondName = new RegExp(searchString, 'i');
        }
        if (showRemove) {
            params.status = BaseStatusClass.enum.DELETE;
        }
        let sort: any = {};
        if (sortDirection === SortDirectionsClass.enum.SECOND_NAME) {
            sort.secondName = 1;
        } else {
            sort.created = -1;
        }
        User.model.find(params)
            .sort(sort)
            .limit(pageSize)
            .skip(pageSize * pageNo)
            .exec((err: any, users: UserInterface[]) => {
                if (err) {
                    utilService.sendError(res, err);
                    return;
                }
                User.model.count(params)
                            .exec((error: any, count: number) => {
                                if (error) {
                                    return utilService.sendError(res, error);
                                }
                                return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(users, User.dto)
                                    .then((items: UserDTOInterface[]) => {
                                        res.send({
                                            items,
                                            totalCount: count,
                                        });
                                    });
                            });
            });
    }));

    /**
     * Получить одного оператора
     */
    app.get(`${API_USER_SERVICE}operators/:id`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params: ListParamsInterface = {
            role: USER_ROLE.enum.OPERATOR,
            _id: id,
        };
        User.model.find(params)
            .exec((err: any, userEntity: UserInterface[]) => {
                if (err) {
                    return utilService.sendError(res, err);
                }
                if (!userEntity || !userEntity.length) {
                    return utilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(userEntity[0], User.dto)
                    .then((item: UserDTOInterface) => res.send(item));
            });
    }));

    /**
     * Создать оператора
     * Обязательные параметры:
     *  username - String
     *  password - String
     * Необязательные параметры:
     *  roleGroup - Array<String>
     */
    app.post(`${API_USER_SERVICE}operators/create`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let username: string | null = req.body.username;
        let password: string | null = req.body.password;
        let firstName: string | null = req.body.firstName;
        let secondName: string | null = req.body.secondName;
        let middleName: string | null = req.body.middleName;
        let email: string | null = req.body.email;
        let phone: string | null = req.body.phone;
        let isInvestAuthorized: boolean = req.body.isInvestAuthorized;
        let municipalArea: string | null = req.body.municipalArea;

        User.model
            .find({
                username,
            })
            .exec((err: any, userEntity: UserInterface[]) => {
                if (err) {
                    utilService.sendError(res, err);
                    return;
                }
                if (userEntity && userEntity.length) {
                    utilService.sendError(res, { error_description: 'Пользователь с таким логином уже существует' });
                    return;
                }
                if (!username || !password) {
                    utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
                    return;
                }
                let operator = User.createUser(username, password, USER_ROLE.enum.OPERATOR, {
                    firstName,
                    secondName,
                    middleName,
                    email,
                    phone,
                    roleGroup: [],
                    isInvestAuthorized,
                    municipalArea
                });
                operator.save((error: any, operatorSave: UserInterface) => {
                    if (error) {
                        return utilService.sendError(res, error);
                    }
                    return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(operatorSave, User.dto)
                        .then((item: UserDTOInterface) => res.send(item));
                });
            });
    }));

    /**
     * Редактировать оператора
     */
    app.post(`${API_USER_SERVICE}operators/:id/update`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let roleGroup: string[] | null | undefined = req.body.roleGroup;
        let firstName: string | null = req.body.firstName;
        let secondName: string | null = req.body.secondName;
        let middleName: string | null = req.body.middleName;
        let email: string | null = req.body.email;
        let phone: string | null = req.body.phone;
        let isInvestAuthorized: boolean = req.body.isInvestAuthorized;
        let municipalArea: string | null = req.body.municipalArea;

        User.model.findById(id)
                    .exec((err: any, userEntity: UserInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!userEntity) {
                            utilService.sendError(res, { error_description: 'Пользователь не найден' });
                            return;
                        }
                        userEntity.roleGroup = roleGroup ? roleGroup : [];
                        userEntity.firstName = firstName;
                        userEntity.secondName = secondName;
                        userEntity.middleName = middleName;
                        userEntity.email = email;
                        userEntity.phone = phone;
                        userEntity.isInvestAuthorized = isInvestAuthorized;
                        userEntity.municipalArea = municipalArea;
                        
                        userEntity.save((error: any, userEntitySave: UserInterface) => {
                            if (error) {
                                return utilService.sendError(res, error);
                            }
                            return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(userEntitySave, User.dto)
                                .then((item: UserDTOInterface) => res.send(item));
                        });
                    });
    }));

    /**
     * Задать новый пароль пользователя
     * Необязательные параметры:
     *  password - String
     */
    app.post(`${API_USER_SERVICE}operators/:id/update-password`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let password: string = req.body.password;
        if (!password) {
            utilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        User.model.findById(id)
            .exec((err: any, userEntity: UserInterface) => {
                if (err) {
                    utilService.sendError(res, err);
                    return;
                }
                if (!userEntity) {
                    utilService.sendError(res, { error_description: 'Пользователь не найден' });
                    return;
                }
                let changeUserEntity: UserInterface = User.updatePassword(userEntity, password);
                changeUserEntity.save((error: any, userEntitySave: UserInterface) => {
                    if (error) {
                        return utilService.sendError(res, error);
                    }
                    return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(userEntitySave, User.dto)
                        .then((item: UserDTOInterface) => res.send(item));
                });
            });
    }));

    /**
     * Удалить оператора
     */
    app.post(`${API_USER_SERVICE}operators/:id/remove`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        User.model.findById(id)
                    .exec((err: any, userEntity: UserInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!userEntity) {
                            utilService.sendError(res, { error_description: 'Пользователь не найден' });
                            return;
                        }
                        userEntity.remove((error) => {
                            if (error) {
                                return utilService.sendError(res, error);
                            }
                            return res.send({
                                message: 'Оператор успешно удалён',
                            });
                        });
                    });
    }));

    /**
     * Активировать оператора
     */
    app.post(`${API_USER_SERVICE}operators/:id/activate`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        User.model.findById(id)
                    .exec((err: any, userEntity: UserInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!userEntity) {
                            utilService.sendError(res, { error_description: 'Пользователь не найден' });
                            return;
                        }
                        userEntity.status = BaseStatusClass.enum.ACTIVE;
                        userEntity.save((error: any, userEntitySave: UserInterface) => {
                            if (error) {
                                return utilService.sendError(res, error);
                            }
                            return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(userEntitySave, User.dto)
                                .then((item: UserDTOInterface) => res.send(item));
                        });
                    });
    }));

    /**
     * Деактивировать оператора
     */
    app.post(`${API_USER_SERVICE}operators/:id/deactivate`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        User.model.findById(id)
                    .exec((err: any, userEntity: UserInterface) => {
                        if (err) {
                            utilService.sendError(res, err);
                            return;
                        }
                        if (!userEntity) {
                            utilService.sendError(res, { error_description: 'Пользователь не найден' });
                            return;
                        }
                        userEntity.status = BaseStatusClass.enum.DELETE;
                        userEntity.save((error: any, userEntitySave: UserInterface) => {
                            if (error) {
                                return utilService.sendError(res, error);
                            }
                            return utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(userEntitySave, User.dto)
                                .then((item: UserDTOInterface) => res.send(item));
                        });
                    });
    }));
};
