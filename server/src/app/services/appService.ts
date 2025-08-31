import accessTokenService from '../services/accessTokenService';
import categoryService from '../services/categoryService';
import layersService from '../services/layersService';
import objectService from '../services/objectService';
import refreshTokenService from '../services/refreshTokenService';
import roleGroupService from '../services/roleGroupService';
import stateObjectService from '../services/stateObjectService';
import userService from '../services/userService';

import Industries from '../models/infustry';
import LandCategoriesImport from '../models/landCategory';
import LandTenuresImport from '../models/landTenure';
import MunicipalAreasImport from '../models/municipalArea';

export interface ConfigAppServiceInterface {
    [index: string]: () => Promise<any>;
    initIndustries: () => Promise<any>;
    initAuth: () => Promise<any>;
    initCategory: () => Promise<any>;
    initRoleGroup: () => Promise<any>;
    initStateObject: () => Promise<any>;
    importObjectFromFile: () => Promise<any>;
    initLayers: () => Promise<any>;
    initCoverage: () => Promise<any>;
}
class AppService {
    /**
     * С помощью этого метода приводим базу к рабочему состоянию
     */
    static initDB = (): Promise<any> => {
        return Promise.all([
            AppService.initAuth(),
            AppService.initCategory(),
            AppService.initRoleGroup(),
            AppService.initStateObject(),
            AppService.importObjectFromFile(),
            AppService.initLayers(),
            AppService.initMunicipalAreas(),
            AppService.initIndustries(),
            AppService.initLandCategories(),
            AppService.initLandTenures(),
        ]);
    };

    /**
     * Инициализируем таблицы пользователей
     */
    static initAuth = (): Promise<any> => {
        return refreshTokenService
            .initRefreshToken()
            .then(() => accessTokenService.initAccessToken())
            .then(() => userService.initUser());
    };

    /**
     * Инициализируем таблицу категорий
     */
    static initCategory = (): Promise<any> => {
        return categoryService.initCategory();
    };

    /**
     * Инициализируем таблицу ролевых групп
     */
    static initRoleGroup = (): Promise<any> => {
        return roleGroupService.initRoleGroup();
    };

    /**
     * Инициализируем таблицу состояний объектов
     */
    static initStateObject = (): Promise<any> => {
        return stateObjectService.initStateObject();
    };

    static initMunicipalAreas = (): Promise<any> => {
        const municipalAreas = [
            'Воскресенский р-он',
            'г.о.г.Кулебаки',
            'г.о.г.Арзамас',
            'г.о.г.Дзержинск',
            'Большеболдинский р-он',
            'Гагинский р-он',
            'Пильнинский р-он',
            'Лысковский р-он',
            'Бутурлинский р-он',
            'Уренский р-он',
            'Городецкий р-он',
            'Шатковский р-он',
            'Вачский р-он',
            'Павловский р-он',
            'Володарский р-он',
            'Арзамасский р-он',
            'г.о.Перевозский',
            'г.о.г.Нижний Новгород',
            'Кстовский р-он',
            'Сеченовский р-он',
            'Ковернинский р-он',
            'г.о.г.Шахунья',
            'г.о.Воротынский',
            'г.о.Сокольский',
            'Краснобаковский р-он',
            'Лукояновский р-он',
            'Балахнинский р-он',
            'Богородский р-он',
            'г.о.г.Первомайск',
            'г.о.г.Саров',
            'г.о.Семеновский',
            'г.о.Навашинский',
            'г.о.г.Бор',
            'г.о.г.Чкаловск',
            'Ветлужский р-он',
            'Варнавинский р-он',
            'Ардатовский р-он',
            'Тонкинский р-он',
            'Починковский р-он',
            'Дивеевский р-он',
            'Большемурашкинский р-он',
            'Вознесенский р-он',
            'г.о.г.Выкса',
            'Тоншаевский р-он',
            'Сосновский р-он',
            'Сергачский р-он',
            'Вадский р-он',
            'Дальнеконстантиновский р-он',
            'Шарангский р-он',
            'Спасский р-он',
            'Княгининский р-он',
        ];

        for (const municipalArea of municipalAreas) {
            const model = Object.assign(new MunicipalAreasImport.model(), {
                title: {
                    RUSSIAN: municipalArea,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            });
            model.save();
        }

        return new Promise((resolve, reject) => resolve(true));
    };

    static initLandTenures = (): Promise<any> => {
        const items = ['Собственность', 'Аренда'];

        for (const item of items) {
            const model = Object.assign(new LandTenuresImport.model(), {
                title: {
                    RUSSIAN: item,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            });
            model.save();
        }

        return new Promise((resolve, reject) => resolve(true));
    };

    static initLandCategories = (): Promise<any> => {
        const items = [
            'Земли промышленности, энергетики, транспорта, связи, радиовещания, телевидения, информатики, земли для обеспечения космической деятельности',
            'Земли населенных пунктов',
        ];

        for (const item of items) {
            const model = Object.assign(new LandCategoriesImport.model(), {
                title: {
                    RUSSIAN: item,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            });
            model.save();
        }

        return new Promise((resolve, reject) => resolve(true));
    };

    static initIndustries = (): Promise<any> => {
        const items = [
            'Деятельность творческая, деятельность в области искусства и организации развлечений',
            'Предоставление социальных услуг без обеспечения проживания',
            'Деятельность экстерриториальных организаций и органов',
            'Деятельность недифференцированная частных домашних хозяйств по производству товаров и предоставлению услуг для собственного потребления',
            'Деятельность домашних хозяйств с наемными работниками',
            'Деятельность по предоставлению прочих персональных услуг',
            'Ремонт компьютеров, предметов личного потребления и хозяйственно-бытового назначения',
            'Деятельность общественных организаций',
            'Деятельность в области спорта, отдыха и развлечений',
            'Деятельность по организации и проведению азартных игр и заключению пари, по организации и проведению лотерей',
            'Деятельность библиотек, архивов, музеев и прочих объектов культуры',
            'Деятельность по уходу с обеспечением проживания',
            'Деятельность в области здравоохранения',
            'Образование',
            'Деятельность органов государственного управления по обеспечению военной безопасности, обязательному социальному обеспечению',
            'Деятельность административно-хозяйственная, вспомогательная деятельность по обеспечению функционирования организации, деятельность по предоставлению прочих вспомогательных услуг для бизнеса',
            'Деятельность по обслуживанию зданий и территорий',
            'Деятельность по обеспечению безопасности и проведению расследований',
            'Деятельность туристических агентств и прочих организаций, предоставляющих услуги в сфере туризма',
            'Деятельность по трудоустройству и подбору персонала',
            'Аренда и лизинг',
            'Деятельность ветеринарная',
            'Деятельность профессиональная научная и техническая прочая',
            'Деятельность рекламная и исследование конъюнктуры рынка',
            'Научные исследования и разработки',
            'Деятельность в области архитектуры и инженерно-технического проектирования; технических испытаний, исследований и анализа',
            'Деятельность головных офисов; консультирование по вопросам управления',
            'Деятельность в области права и бухгалтерского учета',
            'Операции с недвижимым имуществом',
            'Деятельность вспомогательная в сфере финансовых услуг и страхования',
            'Страхование, перестрахование, деятельность негосударственных пенсионных фондов, кроме обязательного социального обеспечения',
            'Деятельность по предоставлению финансовых услуг, кроме услуг по страхованию и пенсионному обеспечению',
            'Деятельность в области информационных технологий',
            'Разработка компьютерного программного обеспечения, консультационные услуги в данной области и другие сопутствующие услуги',
            'Деятельность в сфере телекоммуникаций',
            'Деятельность в области телевизионного и радиовещания',
            'Производство кинофильмов, видеофильмов и телевизионных программ, издание звукозаписей и нот',
            'Деятельность издательская',
            'Деятельность по предоставлению продуктов питания и напитков',
            'Деятельность по предоставлению мест для временного проживания',
            'Деятельность почтовой связи и курьерская деятельность',
            'Складское хозяйство и вспомогательная транспортная деятельность',
            'Деятельность воздушного и космического транспорта',
            'Деятельность водного транспорта',
            'Деятельность сухопутного и трубопроводного транспорта',
            'Торговля розничная, кроме торговли автотранспортными средствами и мотоциклами',
            'Торговля оптовая, кроме оптовой торговли автотранспортными средствами и мотоциклами',
            'Торговля оптовая и розничная автотранспортными средствами и мотоциклами и их ремонт',
            'Работы строительные специализированные',
            'Строительство инженерных сооружений',
            'Строительство зданий',
            'Предоставление услуг в области ликвидации последствий загрязнений и прочих услуг, связанных с удалением отходов',
            'Сбор, обработка и утилизация отходов; обработка вторичного сырья',
            'Сбор и обработка сточных вод',
            'Забор, очистка и распределение воды',
            'Обеспечение электрической энергией, газом и паром; кондиционирование воздуха',
            'Ремонт и монтаж машин и оборудования',
            'Производство прочих готовых изделий',
            'Производство мебели',
            'Производство прочих транспортных средств и оборудования',
            'Производство автотранспортных средств, прицепов и полуприцепов',
            'Производство машин и оборудования, не включенных в другие группировки',
            'Производство электрического оборудования',
            'Производство компьютеров, электронных и оптических изделий',
            'Производство готовых металлических изделий, кроме машин и оборудования',
            'Производство металлургическое',
            'Производство прочей неметаллической минеральной продукции',
            'Производство резиновых и пластмассовых изделий',
            'Производство лекарственных средств и материалов, применяемых в медицинских целях',
            'Производство химических веществ и химических продуктов',
            'Производство кокса и нефтепродуктов',
            'Деятельность полиграфическая и копирование носителей информации',
            'Производство бумаги и бумажных изделий',
            'Обработка древесины и производство изделий из дерева и пробки, кроме мебели, производство изделий из соломки и материалов для плетения',
            'Производство кожи и изделий из кожи',
            'Производство одежды',
            'Производство текстильных изделий',
            'Производство табачных изделий',
            'Производство напитков',
            'Производство пищевых продуктов',
            'Предоставление услуг в области добычи полезных ископаемых',
            'Добыча прочих полезных ископаемых',
            'Добыча металлических руд',
            'Добыча нефти и природного газа',
            'Добыча угля',
            'Рыболовство и рыбоводство',
            'Лесоводство и лесозаготовки',
            'Растениеводство и животноводство, охота и предоставление соответствующих услуг в этих областях',
        ];

        for (const item of items) {
            const model = Object.assign(new Industries.model(), {
                title: {
                    RUSSIAN: item,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            });
            model.save();
        }

        // for (const item of items) {
        //     Industries.model.create({ title: item });
        // }

        return new Promise((resolve, reject) => resolve(true));
    };

    static initUpdateMunicipals = async (): Promise<any> => {
        const municipals = await MunicipalAreasImport.model.find({}).exec();
        for (const municipal of municipals) {
            if (municipal.title && municipal.title.RUSSIAN) {
                if (municipal.title.RUSSIAN.includes('р-он')) {
                    const newTitle = municipal.title.RUSSIAN.replace('р-он', 'округ');
                    await municipal.updateOne({ "title.RUSSIAN" : newTitle });
                } else if (municipal.title.RUSSIAN.includes("г.о.г.")) {
                    const newTitle = municipal.title.RUSSIAN.replace("г.о.г.", 'г.о.г. ');
                    await municipal.updateOne({ "title.RUSSIAN" : newTitle });
                } else if (municipal.title.RUSSIAN.includes("г.о.")) {
                    const newTitle = municipal.title.RUSSIAN.replace("г.о.", 'г.о. ');
                    await municipal.updateOne({ "title.RUSSIAN" : newTitle });
                }
            }
        }

        return new Promise((resolve, reject) => resolve(true));
    };

    /**
     * Инициализируем таблицу слоёв
     */
    static initLayers = (): Promise<any> => {
        return layersService.initLayers();
    };

    static initCoverage = (): Promise<any> => {
        return layersService.initCoverage();
    };

    /**
     * Заливаем объекты из файла в базу
     */
    static importObjectFromFile = (): Promise<any> => {
        return objectService.importObjectFromFile();
    };

    static initAppendCategories = (): Promise<any> => {
        return categoryService.initAppendCategories();
    }

    static CONFIG: ConfigAppServiceInterface = {
        initAuth: AppService.initAuth,
        initCategory: AppService.initCategory,
        initAppendCategories: AppService.initAppendCategories,
        initRoleGroup: AppService.initRoleGroup,
        initIndustries: AppService.initIndustries,
        initStateObject: AppService.initStateObject,
        importObjectFromFile: AppService.importObjectFromFile,
        initLayers: AppService.initLayers,
        initCoverage: AppService.initCoverage,
        initUpdateMunicipals: AppService.initUpdateMunicipals,
    };
}

export default AppService;
