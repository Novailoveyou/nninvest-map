import { IUserInfo } from '../../types/user';

export class AuthService {
    static PROCESS_REFRESH = false;

    /**
     * Получаем информацию по пользователю
     * @returns {String}
     * TODO сделать отдельный для access_token и refresh_token
     */
    static getUserInfo(): IUserInfo | null {
        try {
            return JSON.parse(window.localStorage.getItem('InvestMapUserInfo') || '');
        } catch (ex) {
            return null;
        }
    }

    /**
     * Запишем информацию о пользователе
     * @param {String} userInfo
     * TODO хранить токены в httpOnly cookie а не в сторадже со всеми данными по юзеру
     */
    static setUserInfo(userInfo: IUserInfo | null): void {
        let oldUserInfo = AuthService.getUserInfo();
        let newUserInfo = oldUserInfo
            ? userInfo
                ? Object.assign(oldUserInfo, userInfo)
                : null
            : userInfo;

        window.localStorage.setItem('InvestMapUserInfo', JSON.stringify(newUserInfo));
    }

    static getUserTokens() {}

    /**
     * Выйти из учётки
     */
    static logOut() {
        AuthService.setUserInfo(null);
        window.location.assign(window.location.href.split('#')[0] + '#/login');
    }
}
