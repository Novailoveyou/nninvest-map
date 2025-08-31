import * as core from 'express-serve-static-core';
import { values } from 'lodash';
import LanguageEntityClass from '../enums/language';

const API_LANGUAGE_SERVICE: string = '/api/language-service/';

export default (app: core.Express) => {
    /**
     * Получить список языков в системе
     */
    app.get(`${API_LANGUAGE_SERVICE}list`, (req, res) => {
        let client: string | null = req.query.client;
        if (!client) {
            client = 'khv';
        }
        res.send({
            items: values(LanguageEntityClass.value)
                        .filter(item => item.clients.findIndex(el => el === client) !== -1)
                        .map(item => Object.assign(item, {
                            default: item.value === LanguageEntityClass.DEFAULT_LANGUAGE,
                        })),
        });
    });
};
