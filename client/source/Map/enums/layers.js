import { LanguageService } from 'source/Global/services/languageService';

const AVAILABLE_LAYERS = [
    {
        layer: {
            url: `https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x=%x&y=%y&z=%z&scale=1&lang=${
                LanguageService.getSelectLanguage() &&
                LanguageService.getSelectLanguage().value === 'ENGLISH'
                    ? 'en_US'
                    : 'ru_RU'
            }&apikey=ceff844a-801a-4be5-b974-f8e6661a06e5`,
            params: {
                attribution: '© Яндекс',
            },
            acsessor: null,
        },
        RUSSIAN: 'Cхема',
        ENGLISH: 'Schema',
        JAPANESE: '',
        CHINESE: '',
        KOREAN: '',
        on: false,
        icon: 'ic_Layer_scheme_24px.svg',
        compile: null,
        value: 'SCHEMA',
    },
    {
        layer: {
            url: `https://core-sat.maps.yandex.net/tiles?l=sat&x=%x&y=%y&z=%z&lang=${
                LanguageService.getSelectLanguage() &&
                LanguageService.getSelectLanguage().value === 'ENGLISH'
                    ? 'en_US'
                    : 'ru_RU'
            }&apikey=ceff844a-801a-4be5-b974-f8e6661a06e5`,
            params: {
                attribution:
                    'Airbus DS 2021, распространяется ООО ИТЦ «СКАНЭКС» © ООО ИТЦ «СКАНЭКС», © Antrix Corporation Ltd., © ООО ИТЦ «СКАНЭКС», © Earthstar Geographics',
                maxZoom: 20,
                subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            },
            acsessor: null,
        },
        RUSSIAN: 'Cпутник',
        ENGLISH: 'Satellite',
        JAPANESE: '',
        CHINESE: '',
        KOREAN: '',
        on: false,
        icon: 'ic_Layer_satellite_24px.svg',
        compile: null,
        value: 'SATELLITE',
    },
    {
        layer: {
            url: `https://core-renderer-tiles.maps.yandex.net/tiles?l=skl&x=%x&y=%y&z=%z&lang=${
                LanguageService.getSelectLanguage() &&
                LanguageService.getSelectLanguage().value === 'ENGLISH'
                    ? 'en_US'
                    : 'ru_RU'
            }&apikey=ceff844a-801a-4be5-b974-f8e6661a06e5`,
            urlAddon: `https://core-sat.maps.yandex.net/tiles?l=sat&x=%x&y=%y&z=%z&lang=${
                LanguageService.getSelectLanguage() &&
                LanguageService.getSelectLanguage().value === 'ENGLISH'
                    ? 'en_US'
                    : 'ru_RU'
            }&apikey=ceff844a-801a-4be5-b974-f8e6661a06e5`,
            params: {
                attribution:
                    'Image © 2018 DigitalGlobe, Inc., © ООО ИТЦ «СКАНЭКС», © Antrix Corporation Ltd., © Earthstar Geographics, © Яндекс',
                maxZoom: 20,
                subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            },
            acsessor: null,
        },
        RUSSIAN: 'Гибрид',
        ENGLISH: 'Hybrid',
        JAPANESE: '',
        CHINESE: '',
        KOREAN: '',
        on: false,
        icon: 'ic_Layer_hybrid_24px.svg',
        compile: null,
        compileAddon: null,
        value: 'HYBRID',
    },
];

export { AVAILABLE_LAYERS };
