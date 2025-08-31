import * as crypto from 'crypto';
import * as core from 'express-serve-static-core';
import globalConfig from '../../config/globalConfig';
import { AccessTokenInterface } from '../global/interface/accessToken';
import { RefreshTokenInterface } from '../global/interface/refreshToken';
import { UserInterface } from '../global/interface/user';
import AccessTokenModel from '../models/accessToken';
import RefreshTokenModel from '../models/refreshToken';
import UserModel from '../models/user';

const AUTH_ERROR_CODE: number = 401;

class AuthService {
    /**
     * Авторизуемся
     */
    static login(username: string, password: string | null, res: core.Response) {
        UserModel.model.findOne({ username }, (err: any, user: UserInterface) => {
            if (err) {
                res.status(AUTH_ERROR_CODE)
                   .send(err);
                return;
            }
            if (!user || !user.salt || !password) {
                res.status(AUTH_ERROR_CODE)
                   .send({
                       error_description: 'Неверный логин или пароль',
                   });
                return;
            }
            if (crypto.createHmac('sha1', user.salt)
                      .update(password)
                      .digest('hex') !== user.hashedPassword) {
                res.status(AUTH_ERROR_CODE)
                   .send({
                       error_description: 'Неверный логин или пароль',
                   });
                return;
            }
            RefreshTokenModel.model.deleteMany({ userId: user._id }, (error: any) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                        .send(error);
                    return;
                }
            });
            AccessTokenModel.model.deleteMany({ userId: user._id }, (error: any) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                       .send(error);
                    return;
                }
            });
            const length: number = 32;
            let tokenValue: string = crypto.randomBytes(length)
                                           .toString('base64');
            let refreshTokenValue: string = crypto.randomBytes(length)
                                                  .toString('base64');
            let token: AccessTokenInterface = Object.assign(new AccessTokenModel.model(), { token: tokenValue, userId: user._id });
            let refreshToken: RefreshTokenInterface = Object.assign(new RefreshTokenModel.model(), { token: refreshTokenValue, userId: user._id });
            refreshToken.save((error: any) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                       .send(error);
                    return;
                }
            });
            token.save((error) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                       .send(error);
                    return;
                }
                res.send({
                    access_token: tokenValue,
                    refresh_token: refreshTokenValue,
                });
                return;
            });
        });
    }

    /**
     * Обновляем токен
     */
    static refresh(refreshToken: string | null, res: core.Response) {
        RefreshTokenModel.model.findOne({ token: refreshToken }, (err: any, token: RefreshTokenInterface) => {
            if (err) {
                res.status(AUTH_ERROR_CODE)
                   .send(err);
                return;
            }
            if (!token) {
                res.status(AUTH_ERROR_CODE)
                   .send({
                       error_description: 'Неверный токен',
                   });
                return;
            }
            UserModel.model.findById(token.userId, (error: any, user: UserInterface) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                       .send(error);
                    return;
                }
                if (!user) {
                    res.status(AUTH_ERROR_CODE)
                       .send({
                           error_description: 'Неверный токен',
                       });
                    return;
                }
                RefreshTokenModel.model.deleteMany({ userId: user._id }, (er: any) => {
                    if (er) {
                        res.status(AUTH_ERROR_CODE)
                           .send(er);
                        return;
                    }
                });
                AccessTokenModel.model.deleteMany({ userId: user._id }, (er: any) => {
                    if (er) {
                        res.status(AUTH_ERROR_CODE)
                           .send(er);
                        return;
                    }
                });
                const length: number = 32;
                let tokenValue: string = crypto.randomBytes(length)
                                               .toString('base64');
                let refreshTokenValue: string = crypto.randomBytes(length)
                                                      .toString('base64');
                let newToken: AccessTokenInterface = Object.assign(new AccessTokenModel.model(), { token: tokenValue, userId: user._id });
                let newRefreshToken: RefreshTokenInterface = Object.assign(new RefreshTokenModel.model(), { token: refreshTokenValue, userId: user._id });
                newRefreshToken
                    .save((er: any) => {
                        if (er) {
                            res.status(AUTH_ERROR_CODE)
                               .send(er);
                            return;
                        }
                    });
                newToken
                    .save((er: any) => {
                        if (er) {
                            res.status(AUTH_ERROR_CODE)
                            .send(er);
                            return;
                        }
                        res.send({
                            access_token: tokenValue,
                            refresh_token: refreshTokenValue,
                        });
                        return;
                    });
            });
        });
    }

    /**
     * Проверка того, что пользователь, который ломится на api - авторизован
     * @param {*} req
     * @param {*} res
     * @param {*} callback
     */
    static checkAuth(req: core.Request, res: core.Response, callback: (user: UserInterface, req: core.Request, res: core.Response) => void) {
        if (!req || !req.headers || !req.headers.authorization) {
            res.status(AUTH_ERROR_CODE)
               .send({
                   error_description: 'Вы не авторизованы',
               });
            return;
        }
        let header: string[] = req.headers.authorization.split(' ');
        if (!header || !header.length || !header[1]) {
            res.status(AUTH_ERROR_CODE)
               .send({});
            return;
        }
        let token: string = header[1];
        AccessTokenModel.model.findOne({ token }, (err: any, tokenResult: AccessTokenInterface) => {
            if (err) {
                res.status(AUTH_ERROR_CODE)
                   .send(err);
                return;
            }
            if (!tokenResult) {
                res.status(AUTH_ERROR_CODE)
                   .send({
                       error_description: 'Вы не авторизованы',
                   });
                return;
            }
            const thousand: number = 1000;
            if (tokenResult.created && Math.round((Date.now() - tokenResult.created) / thousand) > globalConfig.security.tokenLife) {
                AccessTokenModel.model.deleteMany({ token: tokenResult }, (error: any) => {
                    if (error) {
                        res.status(AUTH_ERROR_CODE)
                           .send(error);
                        return;
                    }
                    res.status(AUTH_ERROR_CODE)
                       .send({
                           error_description: 'Вы не авторизованы',
                       });
                    return;
                });
                return;
            }
            UserModel.model.findById(tokenResult.userId, (error: any, user: UserInterface) => {
                if (error) {
                    res.status(AUTH_ERROR_CODE)
                       .send(error);
                    return;
                }
                if (!user) {
                    res.status(AUTH_ERROR_CODE)
                       .send({
                           error_description: 'Вы не авторизованы',
                       });
                    return;
                }
                return callback(user, req, res);
            });
        });
    }

    /**
     * Получить объект текущего пользователя, если он есть
     * @param {*} req
     * @param {*} res
     * @param {*} callback
     */
    static getUser(req: core.Request, res: core.Response, callback: (user: UserInterface | null, req: core.Request, res: core.Response) => void) {
        if (!req || !req.headers || !req.headers.authorization) {
            callback(null, req, res);
            return;
        }
        let header: string[] = req.headers.authorization.split(' ');
        if (!header || !header.length || !header[1]) {
            callback(null, req, res);
            return;
        }
        let token: string = header[1];
        AccessTokenModel.model.findOne({ token }, (err: any, tokenResult: AccessTokenInterface) => {
            if (err) {
                callback(null, req, res);
                return;
            }
            if (!tokenResult) {
                callback(null, req, res);
                return;
            }
            const thousand: number = 1000;
            if (!!tokenResult.created && Math.round((Date.now() - tokenResult.created) / thousand) > globalConfig.security.tokenLife) {
                AccessTokenModel.model.deleteMany({ token }, (error: any) => {
                    if (error) {
                        callback(null, req, res);
                        return;
                    }
                    callback(null, req, res);
                    return;
                });
                return;
            }
            UserModel.model.findById(tokenResult.userId, (error: any, user: UserInterface) => {
                if (error) {
                    callback(null, req, res);
                    return;
                }
                if (!user) {
                    callback(null, req, res);
                    return;
                }
                callback(user, req, res);
                return;
            });
        });
    }
}

export default AuthService;
