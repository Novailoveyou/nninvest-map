import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import * as CategoryConstants from '../constants/categoryConstants';
import { Category } from '../models/category';
import { MapObject } from '../models/mapObject';

class CategoriesActions {
    static DEFAULT_URL = `${globalConfig.api}/category-service/`;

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
            api[method](`${CategoriesActions.DEFAULT_URL}${url}`, _params),
            withoutSpinner,
        );
    }
}

/**
 * Получить список категорий для redux
 */
export function getReduxCategoryGroups(
    pageNo = 0,
    pageSize = globalConfig.maxPageSize,
    language = 'RUSSIAN',
) {
    return (dispatch) => {
        CategoriesActions.API_RESOURCE(null, 'category-groups/list', WsReactBaseService.GET, {
            pageNo: pageNo,
            pageSize: pageSize,
            language: language,
        }).then((res) => {
            dispatch({
                type: CategoryConstants.GET_CATEGORIES_SUCCESS,
                categories: res.data.items ? res.data.items.map((item) => new Category(item)) : [],
                totalCount: res.data.totalCount,
            });
        });
    };
}

export function setReduxCategoryGroups(categories) {
    return (dispatch) => {
        dispatch({
            type: CategoryConstants.GET_CATEGORIES_SUCCESS,
            categories: categories,
        });
    };
}

export function setCategories(categories) {
    return (dispatch) => {
        dispatch({
            type: CategoryConstants.GET_CATEGORIES_SUCCESS,
            categories: categories,
        });
    };
}

export async function getAvailableObjectStates(lang = 'RUSSIAN') {
    const { data } = await api.get(
        `${
            globalConfig.api
        }/state-object-service/list?language=${lang}&pageNo=${0}&pageSize=${1000}`,
    );
    return data.items ? data.items : [];
}

export async function getAvailableMunicipalAreas(title = '') {
    const { data } = await api.get(
        `${globalConfig.api}/municipal-area-service/list?title=${title}`,
    );
    return data.items ? data.items : [];
}

export async function getAvailableInvestSupport(flag = false) {
    // TODO не было и нет такого гет роута есть только пост
    const data = await api.post(`${CategoriesActions.DEFAULT_URL}objects`, {
        isInvestSupport: flag,
        pageNo: 0,
        pageSize: 1000,
    });

    return data.items ?? [];
}

export async function getAvailableTypeOfOwnerships() {
    const { data } = await api.get(`${globalConfig.api}/type-of-ownerships-service/available`);
    return data.items;
}

export async function getCategoryIds(parentId) {
    const res = await api.post(
        `${globalConfig.api}/category-service/categories-child-by-parent-id`,
        { parentId: parentId },
    );
    return res.data;
}

export function getAllCategories() {
    // return WsReactBaseService.doPromise(null, api.get(`${CategoriesActions.DEFAULT_URL}categories`));
    const res = api.get(`${CategoriesActions.DEFAULT_URL}categories`);
    return res.data;
}

/**
 * Получить объекты по категориям
 * @param {Object} params
 * @param {Array[string]} params.ids
 */
export async function getObjects(params, withoutSpinner = false) {
    return WsReactBaseService.doPromise(
        null,
        api.post(`${CategoriesActions.DEFAULT_URL}objects`, params),
        withoutSpinner,
    ).then((res) => (res.items ? res.items.map((item) => new MapObject(item)) : []));
}

/**
 * Получить границы региона
 * @param {Object} params
 */
export function getGeoJsonData() {
    return WsReactBaseService.doPromise(
        null,
        api.get(`/assets/json/${globalConfig.templateFolder}_geojson.json`, {}),
    );
}

export function getAvailableCategoriesTypes() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-types'),
        false,
        false,
    );
}

export function getAvailableAdditionalInvestmentDomain() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-additional-investment'),
        false,
        false,
    );
}

export function getAvailableIndustries() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-industries'),
        false,
        false,
    );
}

export function getAvailableCategoriesTypesOfOwnership() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-ownership-types'),
        false,
        false,
    );
}

export function getAvailableLandCategories() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-land-categories'),
        false,
        false,
    );
}

export function getAvailableLandTenures() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-land-tenures'),
        false,
        false,
    );
}

export function getAvailableAreaDomain() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-areas'),
        false,
        false,
    );
}

export function getAvailableDistancesDomain() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-distances'),
        false,
        false,
    );
}

export function getAvailableSumInvestsDomain() {
    return WsReactBaseService.doPromise(
        null,
        api.get('/api/objects-service/available-sumInvests'),
        false,
        false,
    );
}

/**
 * Получить список групп категорий
 */
export function getCategoryGroups(params) {
    return CategoriesActions.API_RESOURCE(
        null,
        'category-groups/list',
        WsReactBaseService.GET,
        params,
    ).then((res) => ({
        items: res.data.items ? res.data.items.map((item) => new Category(item)) : [],
        totalCount: res.data.totalCount,
    }));
}

/**
 * Получить список категорий
 */
export function getCategories(params) {
    return CategoriesActions.API_RESOURCE(
        null,
        'categories/list',
        WsReactBaseService.GET,
        params,
    ).then((res) => ({
        items: res.data.items ? res.items.map((item) => new Category(item)) : [],
        totalCount: res.data.totalCount,
    }));
}

/**
 * Создать категорию / группу категорий
 */
export function createCategory(itemDTO) {
    return CategoriesActions.API_RESOURCE(
        null,
        'categories/create',
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new Category(res));
}

/**
 * Получение элемента
 */
export function getCategory(itemId) {
    return CategoriesActions.API_RESOURCE(
        null,
        `category/${itemId}`,
        WsReactBaseService.GET_METHOD,
    ).then((res) => new Category(res));
}

/**
 * Удаление элемента
 */
export function removeCategory(itemId) {
    return CategoriesActions.API_RESOURCE(
        null,
        `category/${itemId}/remove`,
        WsReactBaseService.POST_METHOD,
    );
}

/**
 * Обновление элемента
 */
export function updateCategory(itemDTO) {
    return CategoriesActions.API_RESOURCE(
        null,
        `category/${itemDTO.id}/update`,
        WsReactBaseService.POST_METHOD,
        itemDTO,
    ).then((res) => new Category(res));
}
