import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import { AuthService } from '../services/authServices';
import { ITokenResponseData, IUserInfo, TTokenResponse } from '../../types/user';

type TParams = {
    grantType: string;
    username?: string;
    password?: string;
    refreshToken?: string;
};

export class AuthActions {
    static DEFAULT_URL = `${globalConfig.api}/auth-service`;

    public static async token(
        login: string,
        password: string,
        refresh = false,
    ): Promise<ITokenResponseData> {
        const _params: TParams = {
            grantType: refresh ? 'refresh_token' : 'password',
        };

        if (refresh) {
            const userInfo = AuthService.getUserInfo();
            _params.refreshToken = userInfo?.refresh_token;
        } else {
            _params.username = login;
            _params.password = password;
        }

        try {
            const res = await api.post<TTokenResponse>(`${this.DEFAULT_URL}/token`, _params, {
                withCredentials: true,
            });

            const tokens = res.data.data;
            AuthService.setUserInfo(tokens);
            return tokens;
        } catch (e) {
            console.error('Auth token error:', e);
            throw e;
        }
    }

    public static async whoami(): Promise<IUserInfo | void> {
        try {
            const res = await api.get<IUserInfo>(`${this.DEFAULT_URL}/userInfo`);
            AuthService.setUserInfo(res.data);
            return res.data;
        } catch (e) {
            console.error('Auth whoami error:', e);
        }
    }
}
