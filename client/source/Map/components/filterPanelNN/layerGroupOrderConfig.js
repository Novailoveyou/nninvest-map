import { LanguageService } from 'source/Global/services/languageService';

export const layerGroupOrderConfig = () => ({
    //return {
    support: {
        icon: 'support.svg',
        order: 1,
    },
    [`${LanguageService.getItemBySelectLanguage(
        LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
    )}`]: {
        icon: 'transport_infrastructure.svg',
        order: 2,
    },
    [`${LanguageService.getItemBySelectLanguage(
        LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
    )}`]: {
        icon: 'engeneering_infrastructure.svg',
        order: 3,
    },
    [`${LanguageService.getItemBySelectLanguage(
        LanguageService.LANGUAGES_ITEMS.RISK_AND_PROTECTED_ZONES,
    )}`]: {
        icon: 'default.svg',
        order: 4,
    },
    blank: {
        icon: 'default.svg',
        order: 5,
    },
    [`${LanguageService.getItemBySelectLanguage(
        LanguageService.LANGUAGES_ITEMS.ADDITIONAL_OBJECT_LAYERS,
    )}`]: {
        icon: 'default.svg',
        order: 6,
    },
    //}
});
