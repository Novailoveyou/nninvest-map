import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import { MunicipalArea } from '../models/municipalArea';

class MunicipalAreaActions {
    static DEFAULT_URL = `${globalConfig.api}/municipal-area-service/`;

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
            api[method](`${MunicipalAreaActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

export function getAvailable() {
    return MunicipalAreaActions.API_RESOURCE(null, 'available', WsReactBaseService.GET_METHOD)
        .then((res) => {
            return {
                items: res.data ? res.data : [],
                totalCount: res.data.length,
            };
        })
        .catch((err) => {
            // eslint-disable-next-line no-console
            console.error(err);
        });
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
    return MunicipalAreaActions.API_RESOURCE(
        null,
        'list',
        WsReactBaseService.GET_METHOD,
        _params,
    ).then((res) => ({
        items: res.data.items.map((item) => new MunicipalArea(item)),
        totalCount: res.data.totalCount,
    }));
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return MunicipalAreaActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => new MunicipalArea(res.data),
    );
}

/**
 * Удаление элемента
 * TODO вывести message
 */
export function removeItem(itemId) {
    return MunicipalAreaActions.API_RESOURCE(
        null,
        itemId + '/remove',
        WsReactBaseService.POST_METHOD,
    );
}

/**
 * Создание элемента
 */
export function createItem(itemDTO) {
    return MunicipalAreaActions.API_RESOURCE(
        null,
        'create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new MunicipalArea(res.data));
}

/**
 * Обновление элемента
 */
export function updateItem(itemDTO) {
    return MunicipalAreaActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new MunicipalArea(res.data));
}

/**
 * Загрузить фотографию на сервер
 * @param {*} attachment
 */
export function uploadPhoto(attachment) {
    const formData = new FormData();
    formData.append('data', attachment, attachment.name);
    const config = {
        headers: {
            'content-type': 'multipart/form-data',
        },
    };
    return MunicipalAreaActions.API_RESOURCE(
        null,
        'upload-photo',
        WsReactBaseService.POST_METHOD,
        formData,
        config,
        true,
    ).then((res) => res.data);
}
