import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import { RoleGroup } from '../models/roleGroupModel';

class RoleGroupActions {
    static DEFAULT_URL = `${globalConfig.api}/role-group-service/`;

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
            api[method](`${RoleGroupActions.DEFAULT_URL}${url}`, _params, config),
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
    return RoleGroupActions.API_RESOURCE(null, 'list', WsReactBaseService.GET_METHOD, _params).then(
        (res) => ({
            items: res.data.items.map((item) => new RoleGroup(item)),
            totalCount: res.data.totalCount,
        }),
    );
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return RoleGroupActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => new RoleGroup(res.data),
    );
}

/**
 * Удаление элемента
 * TODO выводить message
 */
export function removeItem(itemId) {
    return RoleGroupActions.API_RESOURCE(null, itemId + '/remove', WsReactBaseService.POST_METHOD);
}

/**
 * Создание элемента
 * TODO вывести message
 */
export function createItem(itemDTO) {
    return RoleGroupActions.API_RESOURCE(
        null,
        'create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new RoleGroup(res.data));
}

/**
 * Обновление элемента
 * TODO вывести message
 */
export function updateItem(itemDTO) {
    return RoleGroupActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new RoleGroup(res.data));
}
