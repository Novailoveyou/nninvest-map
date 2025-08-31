import axios, { AxiosInstance, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { AuthActions } from '../Auth/actions/authActions';
import { AuthService } from '../Auth/services/authServices';
import { IUserInfo, ITokenResponseData } from '../types/user';

// Тип для функции подписчика
type TokenRefreshCallback = (token: string) => void;

const api: AxiosInstance = axios.create({
    headers: {
        post: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    },
});

let isRefreshing = false;
let refreshSubscribers: TokenRefreshCallback[] = [];

/**
 * Добавляет обработчик, который будет вызван после завершения обновления токена.
 */
function subscribeTokenRefresh(callback: TokenRefreshCallback): void {
    refreshSubscribers.push(callback);
}

/**
 * Вызывает всех подписчиков с новым токеном.
 */
function onTokenRefreshed(newToken: string): void {
    refreshSubscribers.forEach((callback) => callback(newToken));
    refreshSubscribers = [];
}

/**
 * Добавляет токен авторизации к каждому запросу, если доступен.
 */
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        const userInfo: IUserInfo | null = AuthService.getUserInfo();
        const token = userInfo?.access_token;

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error: any) => Promise.reject(error),
);

/**
 * Обработка ошибок, в том числе автоматическое обновление access_token по refresh_token.
 */
api.interceptors.response.use(
    (response: AxiosResponse): AxiosResponse => response,
    async (error: AxiosError) => {
        const originalRequest: any = error.config;

        const isAuthError = error.response?.status === 401;
        const isNotRetry = !originalRequest._retry;
        const userInfo: IUserInfo | null = AuthService.getUserInfo?.();
        const hasRefreshToken = !!userInfo?.refresh_token;
        const isNotTokenRequest = !originalRequest.url?.includes('auth-service/token');

        if (isAuthError && isNotRetry && hasRefreshToken && isNotTokenRequest) {
            if (isRefreshing) {
                return new Promise((resolve) => {
                    subscribeTokenRefresh((newToken) => {
                        if (originalRequest.headers) {
                            originalRequest.headers.Authorization = `Bearer ${newToken}`;
                        }
                        resolve(api(originalRequest));
                    });
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                // ⬇️ Важно: token возвращает ITokenResponseData (access_token, refresh_token)
                const tokens: ITokenResponseData = await AuthActions.token('', '', true);
                const newToken = tokens.access_token ?? '';

                if (newToken) {
                    // Обновляем только токены!
                    AuthService.setUserInfo({
                        ...userInfo,
                        access_token: tokens.access_token,
                        refresh_token: tokens.refresh_token,
                    });

                    onTokenRefreshed(newToken);

                    if (originalRequest.headers) {
                        originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    }
                    return api(originalRequest);
                } else {
                    AuthService.logOut();
                    return Promise.reject(error);
                }
            } catch (refreshError) {
                AuthService.logOut();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        if (isAuthError && !hasRefreshToken) {
            AuthService.logOut();
        }

        return Promise.reject(error);
    },
);

export { api };
