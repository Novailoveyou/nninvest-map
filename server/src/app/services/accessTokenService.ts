import AccessToken from '../models/accessToken';

class AccessTokenService {
    /**
     * Инициализируем таблицу аксес токенов
     */
    static initAccessToken = () => {
        return new Promise((resolve, reject) => {
            AccessToken.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }
                return resolve(true);
            });
        });
    };
}

export default AccessTokenService;
