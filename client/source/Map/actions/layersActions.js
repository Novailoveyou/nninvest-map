import { globalConfig } from '../../config/globalConfig';
import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { MapLayer } from '../models/mapLayer';

class LayersActions {
    static DEFAULT_URL = `${globalConfig.api}/layers-service/`;

    static API_RESOURCE(
        dispatch,
        url,
        method = WsReactBaseService.GET_METHOD,
        params = {},
        withoutSpinner = false,
    ) {
        let _params = method === WsReactBaseService.GET_METHOD ? { params: params } : params;
        return WsReactBaseService.doPromise(
            dispatch,
            api[method](`${LayersActions.DEFAULT_URL}${url}`, _params),
            withoutSpinner,
        );
    }
}

/**
 * Список слоёв
 */
export function list(params) {
    let _params = Object.assign(
        {
            pageNo: 0,
            pageSize: globalConfig.maxPageSize,
        },
        params,
    );
    return LayersActions.API_RESOURCE(null, 'list', WsReactBaseService.GET_METHOD, _params).then(
        (res) => ({
            items: res.data.items.map((item) => new MapLayer(item)),
            totalCount: res.data.totalCount,
        }),
    );
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return LayersActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => new MapLayer(res.data),
    );
}

/**
 * Удаление элемента
 * TODO вывести месседж
 */
export function removeItem(itemId) {
    return LayersActions.API_RESOURCE(null, itemId + '/remove', WsReactBaseService.POST_METHOD);
}

/**
 * Создание элемента
 * TODO добавить message
 */
export function createItem(itemDTO) {
    return LayersActions.API_RESOURCE(null, 'create', WsReactBaseService.POST_METHOD, itemDTO).then(
        (res) => new MapLayer(res.data),
    );
}

/**
 * Обновление элемента
 */
export function updateItem(itemDTO) {
    return LayersActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new MapLayer(res.data));
}

/**
 * Получение информации по слою с nextGis
 */
export function informationLayer(url, version) {
    return LayersActions.API_RESOURCE(null, 'info', WsReactBaseService.POST_METHOD, {
        url: url,
        version: version,
    });
}
