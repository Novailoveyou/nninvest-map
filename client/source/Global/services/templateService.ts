import { globalConfig } from '../../config/globalConfig';

interface ITemplateServiceConfigItemTemplate {
    [index: string]: string | JSX.Element | undefined;

    default: string | JSX.Element;
    khv?: string | JSX.Element;
    nn?: string | JSX.Element;
}

interface ITemplateServiceConfigItem {
    value: string;
    template: ITemplateServiceConfigItemTemplate;
}

interface ITemplateServiceConfig {
    [index: string]: ITemplateServiceConfigItem;

    INVESTMENT_OBJECT_TITLE: ITemplateServiceConfigItem;
    INVESTMENT_SITE_TITLE: ITemplateServiceConfigItem;
    PROPERTY_TITLE: ITemplateServiceConfigItem;
    FAVICON_BASE64: ITemplateServiceConfigItem;
}

class TemplateService {
    static config: ITemplateServiceConfig = {
        INVESTMENT_OBJECT_TITLE: {
            value: 'INVESTMENT_OBJECT_TITLE',
            template: {
                default: 'Инвестиционный проект',
            },
        },
        INVESTMENT_SITE_TITLE: {
            value: 'INVESTMENT_SITE_TITLE',
            template: {
                default: 'Инвестиционная площадка',
                nn: '',
            },
        },
        PROPERTY_TITLE: {
            value: 'PROPERTY_TITLE',
            template: {
                default: 'Объект недвижимости',
                nn: 'Инвестиционная площадка',
            },
        },
        TASED: {
            value: 'TASED',
            template: {
                default: 'ТОСЭР',
                nn: 'ТОСЭР',
            },
        },
        SEZ: {
            value: 'SEZ',
            template: {
                default: 'ОЭЗ',
                nn: 'ОЭЗ',
            },
        },
        MINERAL: {
            value: 'MINERAL',
            template: {
                default: 'Полезные ископаемые',
                nn: 'Полезные ископаемые',
            },
        },
        TARIFF: {
            value: 'TARIFF',
            template: {
                default: 'Тарифы',
                nn: 'Тарифы',
            },
        },
        ENGINEERING: {
            value: 'ENGINEERING',
            template: {
                default: 'Инженерная инфраструктура',
                nn: 'Инженерная инфраструктура',
            },
        },
        BUSINESS_INCUBATORS: {
            value: 'BUSINESS_INCUBATORS',
            template: {
                default: 'Бизнес-инкубаторы',
                nn: 'Бизнес-инкубаторы',
            },
        },
        CLUSTER_DEVELOPMENT: {
            value: 'CLUSTER_DEVELOPMENT',
            template: {
                default: 'Центры кластерного развития',
                nn: 'Центры кластерного развития',
            },
        },
        ELECTRICITY_OBJECT: {
            value: 'ELECTRICITY_OBJECT',
            template: {
                default: 'Объекты электроэнергии',
                nn: 'Объекты электроэнергии',
            },
        },
        RAILWAY: {
            value: 'RAILWAY',
            template: {
                default: 'Железные дороги',
                nn: 'Железные дороги',
            },
        },
        TRANSPORT_INFRASTRUCRURE: {
            value: 'TRANSPORT_INFRASTRUCRURE',
            template: {
                default: 'Транспортная инфраструктура',
                nn: 'Транспортная инфраструктура',
            },
        },
        FAVICON_BASE64: {
            value: 'FAVICON_BASE64',
            template: {
                default: 'assets/images/favicon.png',
                nn: 'assets/images/favicon.png',
            },
        },
    };

    /**
     * Получить значение строки под заказчика
     */
    static getTemplateString = (value: string): string | JSX.Element => {
        let item: ITemplateServiceConfigItem = TemplateService.config[value];
        if (!item) {
            return '';
        }
        let template: string | JSX.Element | undefined =
            item.template[globalConfig.templateFolder ? globalConfig.templateFolder : 'default'];
        return template ? template : item.template.default;
    };

    /**
     * Сервис развернут в Хабаровске
     */
    static isKhv(): boolean {
        return globalConfig.templateFolder === 'khv';
    }

    /**
     * Сервис развернут в Нижнем новгороде
     */
    static isNn(): boolean {
        return globalConfig.templateFolder === 'nn';
    }

    /**
     * Получаем атрибут для кастомизации стилей
     */
    public static getTemplateAttribute = (): string => {
        if (!globalConfig.templateFolder) {
            return '';
        }
        return `${globalConfig.templateFolder}-template`;
    };
}

export { TemplateService };
