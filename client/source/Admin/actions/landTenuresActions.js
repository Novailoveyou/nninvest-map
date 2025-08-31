import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';

class LandTenureActions {
    static DEFAULT_URL = `${globalConfig.api}/land-tenures-service/`;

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
            api[method](`${LandTenureActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

export function getAvailable() {
    return LandTenureActions.API_RESOURCE(null, 'available', WsReactBaseService.GET_METHOD).then(
        (res) => ({
            items: res.data,
            totalCount: res.data.length,
        }),
    );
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
    return LandTenureActions.API_RESOURCE(
        null,
        'list',
        WsReactBaseService.GET_METHOD,
        _params,
    ).then((res) => ({
        items: res.data.items,
        totalCount: res.data.totalCount,
    }));
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return LandTenureActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => res.data,
    );
}

/**
 * Удаление элемента
 * TODO show message
 */
export function removeItem(itemId) {
    return LandTenureActions.API_RESOURCE(null, itemId + '/remove', WsReactBaseService.POST_METHOD);
}

/**
 * Создание элемента
 * TODO show message
 */
export function createItem(itemDTO) {
    return LandTenureActions.API_RESOURCE(
        null,
        'create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => res.data);
}

/**
 * Обновление элемента
 * TODO show message
 */
export function updateItem(itemDTO) {
    return LandTenureActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => res.data);
}
