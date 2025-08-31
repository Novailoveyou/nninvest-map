import * as core from 'express-serve-static-core';
import ERROR_TYPE from '../enums/errorType';
import USER_ROLE from '../enums/userRole';
import { UserInterface } from '../global/interface/user';
import appService from '../services/appService';
import authService from '../services/authService';
import utilService from '../services/utilService';

const API_DB_SERVICE = '/api/db-service/';

export default (app: core.Express) => {
    app.get(`${API_DB_SERVICE}init-all`, (rq, rs) => authService.getUser(rq, rs, (user: UserInterface | null, req: core.Request, res: core.Response): void => {
        // if (!user || !!user && user.role !== USER_ROLE.enum.ADMIN) {
        //     utilService.sendError(res, null, ERROR_TYPE.enum.PERMISSION_DENIED.value);
        //     return;
        // }
        appService.initDB()
            .then(() => res.send({}));
    }));

    app.post(`${API_DB_SERVICE}init-custom`, (rq, rs) => authService.getUser(rq, rs, (user: UserInterface | null, req: core.Request, res: core.Response): void => {
        if (!user || !!user && user.role !== USER_ROLE.enum.ADMIN) {
            utilService.sendError(res, null, ERROR_TYPE.enum.PERMISSION_DENIED.value);
            return;
        }
        let initRules: string[] = req.body.rules;
        if (!initRules || !initRules.length) {
            res.send({});
            return;
        }
        Promise.all(initRules.map((rule: string) => {
            let callback = appService.CONFIG[rule];
            if (!callback) {
                return Promise.resolve({});
            }
            return appService.CONFIG[rule]();
        }))
            .then(() => res.send({}));
    }));
};
