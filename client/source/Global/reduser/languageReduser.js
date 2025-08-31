import * as languageConstants from '../constants/languageConstants';

const initialState = {
    languages: [],
};

export default function language(state = initialState, action) {
    switch (action.type) {
        case languageConstants.LOADING_LANGUAGE:
            return {
                ...state,
                languages: action.languages ? action.languages : state.languages,
            };

        default:
            return state;
    }
}
