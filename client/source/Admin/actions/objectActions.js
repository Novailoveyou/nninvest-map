import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import axios from 'axios';
import { LanguageService } from '../../Global/services/languageService';
import { globalConfig } from '../../config/globalConfig';
import { STATUS_OBJECT } from '../../Map/enums/statusObject';
import { MapObject } from '../../Map/models/mapObject';

// 'Земли особо охраняемых территорий и объектов' : '003004000000',
// 'Земли населённых пунктов': '003002000000',
// 'Земли промышленности, энергетики, транспорта, связи, радиовещания, телевидения, информатики, земли для обеспечения космической деятельности': '003003000000',
// 'Земли лесного фонда, земли водного фонда и земли запаса': '003005000000, 003006000000, 003007000000',
// 'Земли сельскохозяйственного назначения': '003001000000',

const numberToLand = {
    '003002000000': '42ee169b-a8c4-48cc-922f-f6eee82be70c',
    '003003000000': 'df91dc32-673b-4a7a-805e-6a3b42eadec8',
    '003005000000': '52ba4048-87b8-432c-bbd9-bcd298015089',
    '003004000000': 'b4891e57-74fc-4462-a76f-a5ff992ba0bb',
    '003001000000': '85b0f29b-7533-42c6-9a3e-46aeba5f39f8',
    '003006000000': '52ba4048-87b8-432c-bbd9-bcd298015089',
    '003007000000': '52ba4048-87b8-432c-bbd9-bcd298015089',
};
class ObjectActions {
    static DEFAULT_URL = `${globalConfig.api}/objects-service/`;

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
            api[method](`${ObjectActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

export const rkkInfo = async (cadastralNumber) => {
    let cadastr = LanguageService.getItemBySelectLanguage(cadastralNumber);
    if (cadastr && cadastr.indexOf(';') < 0) {
        cadastr = cadastr
            .trim()
            .split(':')
            .map((item) => {
                let result = item.replace(/^0+/, '');
                return result || '0';
            })
            .join(':');
        const featureTypes = [1, 5];
        let data = null;
        for (let type of featureTypes) {
            const url = `https://pkk.rosreestr.ru/api/features/${type}/${encodeURIComponent(
                cadastr,
            )}`;
            const response = await axios.get(
                url.replace('https://pkk.rosreestr.ru', window.location.origin),
            );
            data = response.data.feature;
            if (data) break;
        }

        if (!data) return data;
        const feature = {
            ...data.attrs,
            area_value: data.attrs.area_value
                ? data.attrs.area_value / 10 ** 4
                : data.attrs.area_value,
            category_type: numberToLand[data.attrs.category_type],
            extent: data.extent,
            center: data.center,
            type: data.type,
        };
        return feature;
    } else {
        return new Promise((resolve) => resolve(null));
    }
};

export const getObjectTileImage = async (extent, cadastr, buffer = 10, type = 1) => {
    if (extent.xmin && extent.ymin && extent.xmax && extent.ymax && cadastr && type) {
        let imageSize = [
            +buffer + buffer + extent.xmax - extent.xmin,
            +buffer + buffer + extent.ymax - extent.ymin,
        ];
        const layerDefs = type === 1 ? [6, 7, 8, 9] : [0, 1, 2, 3, 4, 5];
        const tileParams = {
            dpi: 96,
            transparent: true,
            format: 'png32',
            bbox: [
                extent.xmin - buffer,
                extent.ymin - buffer,
                extent.xmax + buffer,
                extent.ymax + buffer,
            ].join(','),
            size: imageSize,
            bboxSR: '102100',
            imageSR: '102100',
            layers: `show:${layerDefs.join(',')}`,
            layerDefs: '{' + layerDefs.map((num) => `"${num}":"id = '${cadastr}'"`).join(',') + '}',
            f: 'image',
        };
        // "Это может не работать, потому что у росреестра невалидный серт"
        const baseUrl =
            'https://pkk.rosreestr.ru/arcgis/rest/services/PKK6/CadastreSelected/MapServer/export';
        const searchParams = new URLSearchParams();
        Object.keys(tileParams).forEach((param) => {
            searchParams.append(param, tileParams[param]);
        });
        const response = await axios.get(
            `${baseUrl.replace(
                'https://pkk.rosreestr.ru',
                window.location.origin,
            )}?${searchParams.toString()}`,
            { responseType: 'blob' },
        );
        return response.data;
    } else {
        return Promise.resolve(null);
    }
};
/**
 * Список
 */
export function list(params) {
    let _params = Object.assign(
        {
            pageNo: 0,
            pageSize: globalConfig.maxPageSize,
            status: STATUS_OBJECT.ACTIVE.value,
        },
        params,
    );
    return ObjectActions.API_RESOURCE(null, 'list', WsReactBaseService.GET_METHOD, _params).then(
        (res) => ({
            items: res.items.map((item) => new MapObject(item)),
            totalCount: res.totalCount,
        }),
    );
}

export function getAllByParams(params) {
    let _params = Object.assign(
        {
            status: STATUS_OBJECT.ACTIVE.value,
        },
        params,
    );

    return ObjectActions.API_RESOURCE(
        null,
        'all-objects-by-params',
        WsReactBaseService.GET_METHOD,
        _params,
    ).then((items) => items.map((item) => new MapObject(item)));
}

export function getAll() {
    return ObjectActions.API_RESOURCE(null, 'getobjects', WsReactBaseService.POST_METHOD, {}).then(
        (res) => res.map((item) => new MapObject(item)),
    );
}

export async function getObjectById(id) {
    return api
        .get(`${ObjectActions.DEFAULT_URL}getobjects/${id}`)
        .then((res) => new MapObject(res.data));
}

export function upload(objects) {
    return ObjectActions.API_RESOURCE(null, 'upload', WsReactBaseService.POST_METHOD, objects);
}

/**
 * Получение элемента
 */
export function getItem(itemId) {
    return ObjectActions.API_RESOURCE(null, itemId, WsReactBaseService.GET_METHOD).then(
        (res) => new MapObject(res),
    );
}

/**
 * Удаление элемента
 */
export function removeItem(itemId) {
    return ObjectActions.API_RESOURCE(null, itemId + '/remove', WsReactBaseService.POST_METHOD);
}

/**
 * Создание элемента
 */
export function createItem(itemDTO) {
    return ObjectActions.API_RESOURCE(null, 'create', WsReactBaseService.POST_METHOD, itemDTO).then(
        (res) => new MapObject(res),
    );
}

/**
 * Обновление элемента
 */
export function updateItem(itemDTO) {
    return ObjectActions.API_RESOURCE(
        null,
        itemDTO.id + '/update',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new MapObject(res));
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
    return ObjectActions.API_RESOURCE(
        null,
        'upload-photo',
        WsReactBaseService.POST_METHOD,
        formData,
        config,
        true,
    ).then((res) => res);
}
