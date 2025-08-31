import * as core from 'express-serve-static-core';
import { UserDTOInterface, UserInterface } from '../global/interface/user';
import User from '../models/user';
import authService from '../services/authService';
import utilService from '../services/utilService';

const API_AUTH_SERVICE: string = '/api/auth-service/';
const AUTH_ERROR_CODE: number = 401;

export default (app: core.Express) => {
    app.post(`${API_AUTH_SERVICE}token`, (req: core.Request, res: core.Response) => {
        let username: string | null = req.body.username;
        let password: string | null = req.body.password;
        let grantType: string | null = req.body.grant_type;
        let refreshToken: string | null = req.body.refresh_token;
        if (!username) {
            res.status(AUTH_ERROR_CODE)
               .send({
                   error_description: 'Неверный логин или пароль',
               });
            return;
        }
        if (grantType === 'password') {
            return authService.login(username, password, res);
        }
        if (grantType === 'refresh_token') {
            return authService.refresh(refreshToken, res);
        }
    });

    app.get(`${API_AUTH_SERVICE}userInfo`, (rq, rs) => authService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        utilService.convertToDTOWithCallback<UserDTOInterface, UserInterface>(user, User.dto)
            .then((item: UserDTOInterface) => res.send(item));
    }));
};
