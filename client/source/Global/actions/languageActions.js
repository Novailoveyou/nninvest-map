import { WsReactBaseService } from 'ws-react-base-components';
import { api } from '../../config/api';
import { globalConfig } from '../../config/globalConfig';
import * as languageConstants from '../constants/languageConstants';

class LanguageActions {
    static DEFAULT_URL = `${globalConfig.api}/language-service/`;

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
            api[method](`${LanguageActions.DEFAULT_URL}${url}`, _params, config),
            withoutSpinner,
            withoutToast,
        );
    }
}

/**
 * Получить список языков в системе
 */
export function list() {
    return (dispatch) => {
        LanguageActions.API_RESOURCE(null, 'list', WsReactBaseService.GET_METHOD, {
            client: globalConfig.templateFolder,
        }).then((res) => {
            dispatch({
                type: languageConstants.LOADING_LANGUAGE,
                languages: res.data ? res.data : [],
            });
        });
    };
}
