import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';

class LandCategoryActions {
    static DEFAULT_URL = `${globalConfig.api}/land-categories-service/`;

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
            api[method](`${LandCategoryActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

export function getAvailable() {
    return LandCategoryActions.API_RESOURCE(null, 'available', WsReactBaseService.GET_METHOD).then(
        (res) => ({
            items: res,
            totalCount: res.length,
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
    return LandCategoryActions.API_RESOURCE(
        null,
        'list',
        WsReactBaseService.GET_METHOD,
        _params,
    ).then((res) => ({
        items: res.items,
        totalCount: res.totalCount,
    }));
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return LandCategoryActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => res,
    );
}

/**
 * Удаление элемента
 */
export function removeItem(itemId) {
    return LandCategoryActions.API_RESOURCE(
        null,
        itemId + '/remove',
        WsReactBaseService.POST_METHOD,
    );
}

/**
 * Создание элемента
 */
export function createItem(itemDTO) {
    return LandCategoryActions.API_RESOURCE(
        null,
        'create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => res);
}

/**
 * Обновление элемента
 */
export function updateItem(itemDTO) {
    return LandCategoryActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => res);
}
