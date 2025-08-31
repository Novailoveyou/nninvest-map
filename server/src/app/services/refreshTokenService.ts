import RefreshToken from '../models/refreshToken';

class RefreshTokenService {
    /**
     * Инициализируем таблицу рефреш токенов
     */
    static initRefreshToken() {
        return new Promise((resolve, reject) => {
            RefreshToken.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }
                return resolve(true);
            });
        });
    }
}

export default RefreshTokenService;
