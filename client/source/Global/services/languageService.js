export class LanguageService {
    static adminRoute = '/admin';
    static mapRoute = '/map';

    static DEFAULT_LANGUAGE = {
        name: 'Русский язык',
        publicName: 'Русский',
        value: 'RUSSIAN',
        default: true,
    };

    static ENGLISH_LANGUAGE = {
        default: false,
        name: 'Английский язык',
        publicName: 'English',
        value: 'ENGLISH',
    };

    static getLangByRoute() {
        return window.location.href.includes(this.mapRoute)
            ? 'invest-map-select-language/map'
            : 'invest-map-select-language/admin';
    }

    /**
     * Получаем информацию по выбраному языку
     */
    static getSelectLanguage() {
        let selectLanguage = null;
        try {
            const currentRoute = this.getLangByRoute();
            if (currentRoute === 'invest-map-select-language/map') {
                selectLanguage = location.href.includes('#/en')
                    ? LanguageService.ENGLISH_LANGUAGE
                    : LanguageService.DEFAULT_LANGUAGE;
            } else {
                selectLanguage = JSON.parse(window.localStorage.getItem(this.getLangByRoute()));
            }
        } catch (ex) {
            selectLanguage = null;
        }
        if (!selectLanguage) {
            selectLanguage = LanguageService.DEFAULT_LANGUAGE;
        }
        return selectLanguage;
    }

    /**
     * Запишем информацию о выбранном языке
     * @param {String} userInfo
     */
    static setSelectLanguage(selectLanguage) {
        const currentRoute = this.getLangByRoute();
        if (currentRoute === 'invest-map-select-language/map') {
            window.location.replace(
                window.location.href.replace(
                    /(#\/en)|(#\/ru)/g,
                    selectLanguage.value === 'ENGLISH' ? '#/en' : '#/ru',
                ),
            );
        } else {
            window.localStorage.setItem(this.getLangByRoute(), JSON.stringify(selectLanguage));
        }
    }

    /**
     * Получить вариацию переменной в зависимости от выбранного языка
     * @param {*} item
     * @param languages
     */
    static getItemBySelectLanguage(
        item,
        languages = [
            {
                value: 'RUSSIAN',
                default: true,
            },
            {
                value: 'ENGLISH',
            },
            {
                value: 'JAPANESE',
            },
            {
                value: 'CHINESE',
            },
            {
                value: 'KOREAN',
            },
        ],
        isReturnEmptyValueIsNotExistLang = false,
        isReturnEmptyValue = false,
    ) {
        if (!item || !languages || !languages.length) {
            return '';
        }
        let selectLanguage = LanguageService.getSelectLanguage()
            ? LanguageService.getSelectLanguage()
            : languages.filter((el) => !!el.default)[0];
        if (!selectLanguage) {
            return item;
        }
        let defaultLanguage = languages.filter((el) => !!el.default)[0];

        if (typeof item === 'string' && item !== 'null') {
            return item;
        }

        if (
            item[selectLanguage.value] &&
            item[selectLanguage.value].trim &&
            item[selectLanguage.value].trim() &&
            item[selectLanguage.value] !== 'null'
        ) {
            return item[selectLanguage.value];
        }
        if (isReturnEmptyValueIsNotExistLang) {
            return '-';
        }
        if (isReturnEmptyValue) {
            return '';
        }
        if (
            item[defaultLanguage.value] &&
            item[defaultLanguage.value].trim &&
            item[defaultLanguage.value].trim() &&
            item[defaultLanguage.value] !== 'null'
        ) {
            return item[defaultLanguage.value];
        }

        return '';
    }

    static LANGUAGES_ITEMS = {
        ADDITIONAL_OBJECT_LAYERS: {
            RUSSIAN: 'Дополнительные слои объектов',
            ENGLISH: 'Additional object layers',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        RISK_AND_PROTECTED_ZONES: {
            RUSSIAN: 'Территории риска и охранные зоны',
            ENGLISH: 'Risk areas and protected zones',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        ENGINEERING_INFRASTRUCTURE: {
            RUSSIAN: 'Инженерная инфраструктура',
            ENGLISH: 'Engineering infrastructure',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TRANSPORT_INFRASTRUCTURE: {
            RUSSIAN: 'Транспортная инфраструктура',
            ENGLISH: 'Transport infrastructure',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },

        PASSENGER_TRANSPORT: {
            RUSSIAN: 'Объекты пассажирского транспорта',
            ENGLISH: 'Passenger transport facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        RAILWAY_TRANSPORT: {
            RUSSIAN: 'Объекты железнодорожного транспорта',
            ENGLISH: 'Railway transport facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        AIR_TRANSPORT: {
            RUSSIAN: 'Объекты воздушного транспорта',
            ENGLISH: 'Air transport facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        WATER_TRANSPORT: {
            RUSSIAN: 'Объекты водного транспорта',
            ENGLISH: 'Water transport facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        WATERWAYS: {
            RUSSIAN: 'Водные пути',
            ENGLISH: 'Waterways',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        POWER_SUBSTATIONS: {
            RUSSIAN: 'Электроподстанции',
            ENGLISH: 'Power substations',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        WATER_FACILITIES: {
            RUSSIAN: 'Объекты водоснабжения',
            ENGLISH: 'Water supply facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        DISPOSAL_FACILITIES: {
            RUSSIAN: 'Объекты водоотведения',
            ENGLISH: 'Water disposal facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TRUNK_PIPELINE: {
            RUSSIAN: 'Магистральный трубопровод',
            ENGLISH: 'Trunk pipeline',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        POWER_STATIONS: {
            RUSSIAN: 'Электростанции',
            ENGLISH: 'Power stations',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        HEAT_FACILITIES: {
            RUSSIAN: 'Объекты теплоснабжения',
            ENGLISH: 'Heat supply facilities',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        HEAT_NETWORK: {
            RUSSIAN: 'Сети теплоснабжения',
            ENGLISH: 'Heat supply networks',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LAND_BY_CATEGORY: {
            RUSSIAN: 'Земли по категориям',
            ENGLISH: 'Land by category',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TECH_RISK: {
            RUSSIAN: 'Территория риска ЧС техногенного характера',
            ENGLISH: 'Technogenic emergency risk area',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        NATURE_RISK: {
            RUSSIAN: 'Территория риска ЧС природного характера',
            ENGLISH: 'Natural emergency risk area',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        RAILWAYS: {
            RUSSIAN: 'Железные дороги',
            ENGLISH: 'Railways',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        POWERLINES: {
            RUSSIAN: 'Линии электропередач',
            ENGLISH: 'Power lines',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        WATERLINE: {
            RUSSIAN: 'Сети водоснабжения',
            ENGLISH: 'Water pipeline',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        DESIGNED_HIGHWAYS: {
            RUSSIAN: 'Проектируемые автомобильные дороги',
            ENGLISH: 'Designed highways',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        BECOME_RESIDENT_LABEL: {
            RUSSIAN: 'Стать резидентом ОЭЗ',
            ENGLISH: 'Become a SEZ resident',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        BECOME_RESIDENT: {
            RUSSIAN: 'Стать резидентом',
            ENGLISH: 'Become a resident',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SHARE_CARD: {
            RUSSIAN: 'Поделиться',
            ENGLISH: 'Share',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        INVEST_PORTAL_LINK: {
            RUSSIAN: 'https://www.nn-invest.ru/ru',
            ENGLISH: 'https://www.nn-invest.ru/en',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        INVEST_PORTAL: {
            RUSSIAN: 'Инвестиционный портал',
            ENGLISH: 'Investment portal',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        OBJECTS_ALERT: {
            RUSSIAN:
                'Уважаемый пользователь! На карте ведутся работы, в ближайшее время будут добавлены новые объекты на карте',
            ENGLISH:
                'Dear user! Work is underway on the map, new objects on the map will be added in the near future',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TARIFF: {
            RUSSIAN: 'Тарифы',
            ENGLISH: 'Tariff',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SUPPORT_MEASURES: {
            RUSSIAN: 'Меры поддержки',
            ENGLISH: 'Support measures',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CLEAR_ALL: {
            RUSSIAN: 'Очистить фильтры',
            ENGLISH: 'Reset filters',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SITE: {
            RUSSIAN: 'Сайт',
            ENGLISH: 'Site',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        DIRECTION_ACTIVITY: {
            RUSSIAN: 'Направление деятельности',
            ENGLISH: 'Activity',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MAIN_SITE_LINK: {
            RUSSIAN: 'https://www.nn-invest.ru/ru',
            ENGLISH: 'https://www.nn-invest.ru/en',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        DEFAULT: {
            RUSSIAN: '',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MASTER_TITLE: {
            RUSSIAN: 'Нижегородская область Территория инвестиций',
            ENGLISH: 'Nizhny Novgorod region Investment area',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TITLE: {
            RUSSIAN: 'Инвестиционная карта',
            ENGLISH: 'Invest Map',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SUB_TITLE: {
            RUSSIAN: 'Хабаровского края',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        APPLY_FILTER: {
            RUSSIAN: 'Применить фильтр',
            ENGLISH: 'Apply Filter',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SHOW_ALL: {
            RUSSIAN: 'Выбрать все',
            ENGLISH: 'Select All',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CHANGE_LANG: {
            RUSSIAN: 'Изменить язык',
            ENGLISH: 'Change Language',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SELECT_MAP: {
            RUSSIAN: 'Выбрать карту',
            ENGLISH: 'Choose Map',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SELECT_LANG: {
            RUSSIAN: 'Выбрать язык',
            ENGLISH: 'Choose Language',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SEARCH_PLACEHOLDER: {
            RUSSIAN: 'Поиск объектов',
            ENGLISH: 'Search',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MUNICIPALITY: {
            RUSSIAN: 'Муниципальное образование',
            ENGLISH: 'Municipality',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        INVESTSUPPORT: {
            RUSSIAN: 'На сопровождении АО «Корпорация развития Нижегородской области»',
            ENGLISH: 'Accompanied by Nizhny Novgorod Region Development Corporation JSC',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        HIDE_ALL: {
            RUSSIAN: 'Скрыть все',
            ENGLISH: 'Hide All',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        STATE: {
            RUSSIAN: 'состояние',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        ALL_INVESTMENT: {
            RUSSIAN: 'инвестиций',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        DISTRICTS: {
            RUSSIAN: 'Районы',
            ENGLISH: 'Areas',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LINK_TITLE: {
            RUSSIAN: 'Поделиться картой',
            ENGLISH: 'Share Map',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LINK_TITLE_CARD: {
            RUSSIAN: 'Поделиться карточкой',
            ENGLISH: 'Share Card',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LINK_COPY: {
            RUSSIAN: 'Скопировать ссылку',
            ENGLISH: 'Copy Link',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LINK_SUCCESS_MESSAGE: {
            RUSSIAN: 'Ссылка скопирована',
            ENGLISH: 'Link Copied',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SHOW_MORE: {
            RUSSIAN: 'Показать ещё',
            ENGLISH: 'Show more',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        OWN: {
            RUSSIAN: 'Собственность',
            ENGLISH: 'Own',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        YES: {
            RUSSIAN: 'Да',
            ENGLISH: 'Yes',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        NO: {
            RUSSIAN: 'Нет',
            ENGLISH: 'No',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MLN: {
            RUSSIAN: 'млн руб.',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MLRD: {
            RUSSIAN: 'млрд руб.',
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LAYERS_EMPTY: {
            RUSSIAN: 'Нет доступных слоёв',
            ENGLISH: 'Available Layers Is Not Exist',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        ENTITY_EMPTY: {
            RUSSIAN: 'Нет доступных элементов',
            ENGLISH: 'Available Elements Is Not Exist',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CLOSE: {
            RUSSIAN: 'Закрыть',
            ENGLISH: 'Close',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        AREA: {
            RUSSIAN: 'Площадь (га)',
            ENGLISH: 'Area (ha)',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CADASTRAL_NUMBER: {
            RUSSIAN: 'Кадастровый номер',
            ENGLISH: 'Cadastral Number',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MAP_OBJECT: {
            ACCESS_ROADS: {
                RUSSIAN: 'Транспортная инфраструктура',
                ENGLISH: 'Transport infrastructure',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            ADDITIONAL_INVESTMENT: {
                RUSSIAN: 'Объем дополнительных инвестиций (млн. руб.)',
                ENGLISH: 'Additional Investment (mln rub)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            SUM_INVESTMENTS: {
                RUSSIAN: 'Сумма инвестиций',
                ENGLISH: 'Sum Investments',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            ADDRESS: {
                RUSSIAN: 'Адрес',
                ENGLISH: 'Address',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            AREA: {
                RUSSIAN: 'Площадь (Га)',
                ENGLISH: 'Area (ga)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CADASTRAL_NUMBER: {
                RUSSIAN: 'Кадастровый номер земельного участка',
                ENGLISH: 'Cadastral Number',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CATEGORY: {
                RUSSIAN: 'Категория',
                ENGLISH: 'Category',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            COLOR: {
                RUSSIAN: 'Цвет',
                ENGLISH: 'Color',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CONTACT: {
                RUSSIAN: 'Контактное лицо',
                ENGLISH: 'Contact',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            COORDS: {
                RUSSIAN: 'Координаты',
                ENGLISH: 'Coordinates',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CREATE_DATE: {
                RUSSIAN: 'Дата создания',
                ENGLISH: 'Create Date',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CREATE_DATE_OBJECT: {
                RUSSIAN: 'Дата формирования объекта',
                ENGLISH: 'Create Date',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            STATE_OBJECT: {
                RUSSIAN: 'Фактическое состояние',
                ENGLISH: 'State Object',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TYPE: {
                RUSSIAN: 'Тип объекта',
                ENGLISH: 'Type',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TITLE: {
                RUSSIAN: 'Название',
                ENGLISH: 'Title',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            OWNER: {
                RUSSIAN: 'Собственник',
                ENGLISH: 'Owner',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            PHONE: {
                RUSSIAN: 'Телефон',
                ENGLISH: 'Phone',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            SEPARATE_ENTRY: {
                RUSSIAN: 'Наличие отдельного въезда',
                ENGLISH: 'Separate Entry',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TYPE_OF_OWNERSHIP: {
                RUSSIAN: 'Форма собственности',
                ENGLISH: 'Type Of Ownership',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            VISUAL_TYPE: {
                RUSSIAN: 'Тип отображения',
                ENGLISH: 'Visual Type',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },

            // WEIGHT: {
            //     RUSSIAN: "Вес",
            //     ENGLISH: "Address",
            //     JAPANESE: "",
            //     CHINESE: "",
            //     KOREAN: ""
            // },

            COMMUNICATION_AND_INTERNET: {
                RUSSIAN: 'Связь и интернет',
                ENGLISH: 'Communication and internet',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TAXES_FIELD: {
                RUSSIAN: 'Налоги',
                ENGLISH: 'Taxes',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TERRITORIAL_ZONES: {
                RUSSIAN: 'Территориальные зоны',
                ENGLISH: 'Territorial zones',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },

            STATUS: {
                RUSSIAN: 'Статус',
                ENGLISH: 'State',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            DOP_INFO: {
                RUSSIAN: 'Дополнительная информация',
                ENGLISH: 'Additional Info',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TYPE_AREA: {
                RUSSIAN: 'Тип площадки',
                ENGLISH: 'Type Area',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            DISTANCE_TO_NN: {
                RUSSIAN: 'Расстояние до Нижнего Новгорода, км',
                ENGLISH: 'Distance to NN (km)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            MUNICIPAL_AREA: {
                RUSSIAN: 'Муниципальное образование',
                ENGLISH: 'Municipal Area',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            INDUSTRY: {
                RUSSIAN: 'Отрасль',
                ENGLISH: 'Industry',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },

            PRIVILEGIES: {
                RUSSIAN: 'Льготы и преференции',
                ENGLISH: 'Privilegies',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            SPECIALIZATION: {
                RUSSIAN: 'Специализация',
                ENGLISH: 'Specialization',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            MANUFACTURED_PRODUCTS: {
                RUSSIAN: 'Выпускаемая продукция',
                ENGLISH: 'Manufactured Products',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            WORKPLACES_COUNT: {
                RUSSIAN: 'Количество рабочих мест',
                ENGLISH: 'Workplaces Count',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            LAND_CATEGORY: {
                RUSSIAN: 'Категория земель',
                ENGLISH: 'Land Category',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            LAND_TENURE: {
                RUSSIAN: 'Вид права владения землей',
                ENGLISH: 'Land Tenure',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            FREE_AREAS: {
                RUSSIAN: 'Свободные площади (м2)',
                ENGLISH: 'Free Areas (m2)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            RESIDENTS_COUNT: {
                RUSSIAN: 'Количество резидентов',
                ENGLISH: 'Residents Count',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            EXPANDABILITY: {
                RUSSIAN: 'Возможность расширения',
                ENGLISH: 'Expandability',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            IS_INVEST_SUPPORT: {
                RUSSIAN: 'На сопровождении АО «Корпорация развития Нижегородской области»',
                ENGLISH: 'Expandability',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            //Вид разрешенного использования (текстовое поле)
            SPECIAL_PURPOSE: {
                RUSSIAN: 'Вид разрешенного использования',
                ENGLISH: 'Special Purpose',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            PROVISION_TERMS: {
                RUSSIAN: 'Условия предоставления инвестору',
                ENGLISH: 'Provision Terms',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            DISTANCE_FROM_ROAD: {
                RUSSIAN: 'Удаленность от автодороги, км',
                ENGLISH: 'Distance From Road (km)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TRANSPORT_INFRASTRUCTURE_AVAILABILITY: {
                RUSSIAN: 'Наличие транспортной инфраструктуры',
                ENGLISH: 'Transport Infrastracture Availability',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            HEAT_SUPPLY: {
                RUSSIAN: 'Теплоснабжение',
                ENGLISH: 'Heat Supply',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            GAS_SUPPLY: {
                RUSSIAN: 'Газоснабжение',
                ENGLISH: 'Gas Supply',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            POWER_SUPPLY: {
                RUSSIAN: 'Электроснабжение',
                ENGLISH: 'Power Supply',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            WATER_SUPPLY: {
                RUSSIAN: 'Водоснабжение',
                ENGLISH: 'Water Supply',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            WATER_DISPOSAL: {
                RUSSIAN: 'Водоотведение',
                ENGLISH: 'Water Disposal',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            REAL_ESTATE_ON_SITE: {
                RUSSIAN: 'Информация об объектах недвижимости на участке',
                ENGLISH: 'Real Estate On Site',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CADASTRAL_COST: {
                RUSSIAN: 'Кадастровая стоимость (руб.)',
                ENGLISH: 'Cadastral value (rub.)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            RENT_COST: {
                RUSSIAN: 'Стоимость аренды (выкупа)',
                ENGLISH: 'Rent (redemption) cost',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            HAZARD_CLASS: {
                RUSSIAN: 'Допустимый класс опасности',
                ENGLISH: 'Permissible hazard class',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            RESTRICTIONS: {
                RUSSIAN:
                    'Ограничения (зоны с особыми условиями использования, санитарно-защитные зоны, охранные зоны и т.д.)',
                ENGLISH:
                    'Restrictions (zones with special conditions of use, sanitary protection zones, security zones, etc.)',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            EXTERNAL_CODE: {
                RUSSIAN: 'Код во внешнем источнике',
                ENGLISH: 'Code in external source',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            NEAREST_CITY: {
                RUSSIAN: 'Ближайший город',
                ENGLISH: 'Nearest city',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            DOCUMENTS: {
                RUSSIAN: 'Документы по объекту',
                ENGLISH: 'Documents on the object',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            VALIDITY_YEARS: {
                RUSSIAN: 'Срок действия объекта, лет',
                ENGLISH: 'Object validity period, years',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TOTAL_AREA: {
                RUSSIAN: 'Общая площадь, кв.м.',
                ENGLISH: 'Total area, sq.m.',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            POSSIBILITY_PURCHASING: {
                RUSSIAN: 'Возможность выкупа помещения/участка',
                ENGLISH: 'Possibility of purchasing the premises/plot',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            INDUSTRIES: {
                RUSSIAN: 'Список отраслей',
                ENGLISH: 'List of industries',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            SERVICES: {
                RUSSIAN: 'Инфраструктура и сервисы',
                ENGLISH: 'Infrastructure and services',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            ADDITIONAL_SERVICES: {
                RUSSIAN: 'Дополнительные услуги управляющей компании',
                ENGLISH: 'Additional services of the management company',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            ADMINISTRATOR: {
                RUSSIAN: 'Название администратора объекта',
                ENGLISH: 'Name of the object administrator',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            ADDRESS_ADMINISTRATOR: {
                RUSSIAN: 'Адрес администратора объекта',
                ENGLISH: 'Object administrator address',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            CONTACT_ADMINISTRATOR: {
                RUSSIAN: 'Контактная информация администратора объекта',
                ENGLISH: 'Contact information for the site administrator',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            TIME: {
                RUSSIAN: 'Время работы',
                ENGLISH: 'Operating time',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            AVAILABILITY_FREE_CUSTOM_ZONE_REGIME: {
                RUSSIAN: 'Наличие режима свободной таможенной зоны',
                ENGLISH: 'Availability of a free customs zone regime',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            RESIDENT_CONDITION: {
                RUSSIAN: 'Как стать резидентом',
                ENGLISH: 'How to become a resident',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            MIN_INVEST_COST: {
                RUSSIAN: 'Минимальный объем инвестиций, руб.',
                ENGLISH: 'Minimum investment volume, rub.',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            APPLICATION_FORM: {
                RUSSIAN: 'Форма подачи заявки',
                ENGLISH: 'Application Form',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            GEOTYPE: {
                RUSSIAN: 'Геотип объекта',
                ENGLISH: 'Object geotype',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
            // USAGE_RESTRICTIONS: {
            //     RUSSIAN: "Адрес",
            //     ENGLISH: "Address",
            //     JAPANESE: "",
            //     CHINESE: "",
            //     KOREAN: ""
            // }
        },
        LEGEND: {
            CADASTR: {
                EDGE: {
                    RUSSIAN: 'Граница участка',
                    ENGLISH: 'Plot boundary',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                TERRITORY: {
                    RUSSIAN: 'Территории зданий и строений',
                    ENGLISH: 'Territories of buildings and structures',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            MASTER: {
                RUSSIAN: 'Легенда',
                ENGLISH: 'Legend',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
        },
        ADDRESS: {
            RUSSIAN: 'Адрес',
            ENGLISH: 'Address',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        ADDICTIONAL_LAYERS: {
            RUSSIAN: 'Дополнительные слои',
            ENGLISH: 'Additional Layers',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        COVERAGE_AREA: {
            RUSSIAN: 'Зоны сотовой связи',
            ENGLISH: 'Network coverage area',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CENTER_MAP: {
            RUSSIAN: 'К Нижегородской области',
            ENGLISH: 'To The Nizhny Novgorod Region',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        SHOW_FULL_OBJECT_INFO: {
            RUSSIAN: 'Показать полную информацию',
            ENGLISH: 'Show Full Info',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        FULL_OBJECT_INFO: {
            RUSSIAN: 'Полная информация об объекте',
            ENGLISH: 'Full Object Info',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        LAND_CATEGORY: {
            RUSSIAN: 'Категория земель',
            ENGLISH: 'Land Category',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        TYPE_OF_OWNERSHIP: {
            RUSSIAN: 'Форма собственности',
            ENGLISH: 'Type Of Ownership',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        OWNER: {
            RUSSIAN: 'Собственник',
            ENGLISH: 'Owner',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        CONTACT: {
            RUSSIAN: 'Контактное лицо',
            ENGLISH: 'Contact Person',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        INVESTMENT_SIZE: {
            RUSSIAN: 'Объем инвестиций',
            ENGLISH: 'Investment Size',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        ADD_INFO: {
            RUSSIAN: 'Дополнительная информация',
            ENGLISH: 'Additional Info',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        RESIDENTS_COUNT: {
            RUSSIAN: 'Количество резидентов',
            ENGLISH: 'Residents Count',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        FREE_AREAS: {
            RUSSIAN: 'Свободные площади (м2)',
            ENGLISH: 'Free Areas (m2)',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        PREFERENCES: {
            RUSSIAN: 'Льготы и преференции',
            ENGLISH: 'Benefits and Preferences',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },

        SPECIALISATION: {
            RUSSIAN: 'Специализация',
            ENGLISH: 'Specialisation',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        MANUFACTURED_PRODUCTS: {
            RUSSIAN: 'Выпускаемая продукция',
            ENGLISH: 'Manufactured Products',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },
        WORKSPACES: {
            RUSSIAN: 'Количество рабочих мест',
            ENGLISH: 'Number Of Workspaces',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        },

        FILTER_PANEL: {
            SHOW_RESULTS: {
                SHOW_ON_MAP: {
                    RUSSIAN: 'Показать на карте',
                    ENGLISH: 'Show As Map',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                SHOW_LIST: {
                    RUSSIAN: 'Показать списком',
                    ENGLISH: 'Show As List',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            OTHER_RESULTS: {
                RUSSIAN: 'Остальные результаты',
                ENGLISH: 'Other Results',
                JAPANESE: '',
                CHINESE: '',
                KOREAN: '',
            },
        },

        SUB_CATEGORY_FILTERS: {
            21: {
                INVESTMENT_SIZE: {
                    RUSSIAN: 'Объем инвестиций (млн. руб)',
                    ENGLISH: 'Investment Size (mln rub)',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                ADDITIONAL_INVESTMENT_SIZE: {
                    RUSSIAN: 'Объем дополнительных инвестиций (млн. руб)',
                    ENGLISH: 'Additional Investment Size (mln rub)',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                INDUSTRY: {
                    RUSSIAN: 'Отрасль',
                    ENGLISH: 'Industry',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            64: {
                AREA_RANGE: {
                    FROM: {
                        RUSSIAN: 'От (га)',
                        ENGLISH: 'From (ha)',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    TO: {
                        RUSSIAN: 'До (га)',
                        ENGLISH: 'To (ha)',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                },
                TYPE: {
                    RUSSIAN: 'Тип',
                    ENGLISH: 'Type',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                DISTANCE: {
                    RUSSIAN: 'До Нижнего Новгорода (км)',
                    ENGLISH: 'To Nizhny Novgorod (km)',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                TYPE_OF_OWNERSHIP: {
                    DEFAULT: {
                        RUSSIAN: 'Форма собственности',
                        ENGLISH: 'Type Of Ownership',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    MUNICIPAL: {
                        RUSSIAN: 'Муниципальная',
                        ENGLISH: 'Municipal',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    REGIONAL: {
                        RUSSIAN: 'Региональная',
                        ENGLISH: 'Regional',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    FEDERAL: {
                        RUSSIAN: 'Федеральная',
                        ENGLISH: 'Federal',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    PRIVATE: {
                        RUSSIAN: 'Частная',
                        ENGLISH: 'Private',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                    UNLIMITED: {
                        RUSSIAN: 'Не разграниченная',
                        ENGLISH: 'Unlimited',
                        JAPANESE: '',
                        CHINESE: '',
                        KOREAN: '',
                    },
                },
            },
        },
    };
}
