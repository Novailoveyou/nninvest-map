import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import { User } from '../models/userModel';

class UserActions {
    static DEFAULT_URL = `${globalConfig.api}/user-service/`;

    static API_RESOURCE(
        dispatch,
        url,
        method = WsReactBaseService.GET_METHOD,
        params = {},
        config = {},
        withoutSpinner = false,
        withoutToast = false,
    ) {
        let _params = method === WsReactBaseService.GET_METHOD ? { params: params } : params;
        return WsReactBaseService.doPromise(
            dispatch,
            api[method](`${UserActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

/**
 * Список
 */
export function list(params) {
    let _params = Object.assign(
        {
            pageNo: 0,
            pageSize: globalConfig.maxPageSize,
        },
        params,
    );
    return UserActions.API_RESOURCE(
        null,
        'operators/list',
        WsReactBaseService.GET_METHOD,
        _params,
    ).then((res) => ({
        items: res.data.map((item) => new User(item)),
        totalCount: res.totalCount,
    }));
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemId,
        WsReactBaseService.GET_METHOD,
    ).then((res) => new User(res.data));
}

/**
 * Удаление элемента
 */
export function removeItem(itemId) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemId + '/remove',
        WsReactBaseService.POST_METHOD,
    );
}

/**
 * Создание элемента
 */
export function createItem(itemDTO) {
    return UserActions.API_RESOURCE(
        null,
        'operators/create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new User(res.data));
}

/**
 * Обновление элемента
 */
export function updateItem(itemDTO) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new User(res.data));
}

/**
 * Активация элемента
 */
export function activateItem(itemId) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemId + '/activate',
        WsReactBaseService.POST_METHOD,
    ).then((res) => new User(res.data));
}

/**
 * Деактивация элемента
 */
export function deactivateItem(itemId) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemId + '/deactivate',
        WsReactBaseService.POST_METHOD,
    ).then((res) => new User(res.data));
}

/**
 * Изменение пароля
 */
export function editPassword(itemId, newPassword) {
    return UserActions.API_RESOURCE(
        null,
        'operators/' + itemId + '/update-password',
        WsReactBaseService.POST_METHOD,
        { password: newPassword },
    ).then((res) => new User(res.data));
}
