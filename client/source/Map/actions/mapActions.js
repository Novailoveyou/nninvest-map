import { globalConfig } from '../../config/globalConfig';
import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { AVAILABLE_LAYERS } from '../enums/layers';
import * as MapConstants from '../constants/mapConstants';

class MapActions {
    static DEFAULT_URL = `${globalConfig.api}/map-service/`;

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
            api[method](`${MapActions.DEFAULT_URL}${url}`, _params),
            withoutSpinner,
        );
    }
}

/**
 * Получить ссылку для расшаривания
 */
export function sharedMap(params) {
    let _params = Object.assign(
        {
            zoom: globalConfig.defaultMapZoom,
            lat: globalConfig.defaultCenterMapLat,
            lng: globalConfig.defaultCenterMapLng,
            categories: [],
            region: true,
            selectBaseLayer: Object.values(AVAILABLE_LAYERS)[0].value,
            selectLayer: [],
        },
        params,
    );
    return MapActions.API_RESOURCE(
        null,
        'create-shared',
        WsReactBaseService.POST_METHOD,
        _params,
    ).then((res) => res.data);
}

/**
 * Получить сохранённые параметры
 */
export async function getSharedMap(id) {
    const res = await MapActions.API_RESOURCE(null, id, WsReactBaseService.GET_METHOD);
    return res.data;
}

/**
 * Получить объект
 */
export async function getItem(id) {
    const res = await MapActions.API_RESOURCE(null, `object/${id}`, WsReactBaseService.GET_METHOD);
    return res.data;
}

/**
 * Изменить отображение мобильных фильтров
 */
export function toggleMobileHideFilter(mobileHideFilter) {
    return (dispatch) => {
        dispatch({
            type: MapConstants.TOGGLE_MOBILE_HIDE_FILTER,
            mobileHideFilter: mobileHideFilter,
        });
    };
}

/**
 * Изменить отображение мобильного поиска
 */
export function toggleMobileHideSearch(mobileHideSearch) {
    return (dispatch) => {
        dispatch({
            type: MapConstants.TOGGLE_MOBILE_HIDE_SEARCH,
            mobileHideSearch: mobileHideSearch,
        });
    };
}

/**
 * Изменить отображение полной карточки на мобилке
 */
export function toggleShowFullInfoMarkerMobile(showFullInfoMarkerMobile) {
    return (dispatch) => {
        dispatch({
            type: MapConstants.TOGGLE_SHOW_FULL_INFO_MARKER_MOBILE,
            showFullInfoMarkerMobile: showFullInfoMarkerMobile,
        });
    };
}
