// @ts-nocheck
import xlsx from 'xlsx';
import { MapObject } from '../../Map/models/mapObject';
import { FIELDS_OBJECT, OBJECT_UPDATE_VALIDATION } from './objectUpdateValidation';
import exceljs from 'exceljs';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import { VISUAL_TYPE_OBJECT } from 'source/Map/enums/visualTypeObject';
import { LanguageService } from '../../Global/services/languageService';

const fieldsToLangMap: {} = {
    id: 'Id',
    link: 'Ссылка на карточку',
    status: 'Статус',
    type: 'Тип объекта',
    category: 'Категория',
    title: 'Название',
    municipalArea: 'Муниципальное образование',
    visualType: 'Тип отображения',
    coords: 'Координаты',
    typeArea: 'Тип площадки',
    area: 'Площадь',
    landCategory: 'Категория земель',
    landTenure: 'Вид права владения землей',
    typeOfOwnership: 'Форма собственности',
    expandability: 'Возможность расширения',
    specialPurpose: 'Вид разрешенного использования',
    provisionTerms: 'Условия предоставления инвестору',
    owner: 'Собственник',
    contact: 'Контактное лицо',
    phone: 'Телефон',
    address: 'Адрес',
    cadastralNumber: 'Кадастровый номер',
    distanceToNN: 'до Нижнего Новгорода (км)',
    distanceFromRoad: 'Удаленность от автодороги (км)',
    transportInfrastructureAvailability: 'Наличие транспортной инфраструктуры',
    heatSupply: 'Теплоснабжение',
    gasSupply: 'Газоснабжение',
    powerSupply: 'Электроснабжение',
    waterSupply: 'Водоснабжение',
    waterDisposal: 'Водоотведение',
    dopInfo: 'Дополнительная информация',
    realEstateOnSite: 'Информация об объектах недвижимости на участке',
    privileges: 'Льготы и преференции',
    residentsCount: 'Количество резидентов',
    freeAreas: 'Свободные площади (м2)',
    cadastralCost: 'Кадастровая стоимость',
    rentCost: 'Стоимость аренды (выкупа)',
    hazardClass: 'Допустимый класс опасности',
    restrictions:
        'Ограничения (зоны с особыми условиями использования, санитарно-защитные зоны, охранные зоны и т.д.)',
    communicationAndInternet: 'Связь и интернет',
    taxesField: 'Налоги',
    territorialZones: 'Территориальные зоны',
    industry: 'Отрасль',
    sumInvestments: 'Сумма инвестиций',
    stateObject: 'Фактическое состояние',
    manufacturedProducts: 'Производимая продукция',
    specialization: 'Специализация',
    workplacesCount: 'Количество рабочих мест',
    additionalInvestment: 'Объем дополнительных инвестиций',
    directionActivity: 'Направление деятельности',
    site: 'Сайт',
    isInvestSupport: 'На сопровождении АО «Корпорация развития Нижегородской области»',
    taxes: 'Налоговые льготы',
    features: 'Дополнительная информация (таблица)',
    nearestCity: 'Близжайший город',
    validityYears: 'Срок действия объекта, лет',
    possibilityPurchasingObject: 'Возможность выкупа помещения/участка',
    services: 'Инфраструктура и сервисы',
    additionalServices: 'Дополнительные услуги управляющей компании',
    administrator: 'Название администратора объекта',
    addressAdministrator: 'Адрес администратора объекта',
    contactAdministrator: 'Контактная информация администратора объекта',
    time: 'Время работы',
    availabilityFreeCustomZoneRegime: 'Наличие режима свободной таможенной зоны',
    residentCondition: 'Как стать резидентом',
    minInvestCost: 'Минимальный объем инвестиций, руб.',
    // applicationForm: "Форма подачи заявки"
    createDateObject: 'Год формирования объекта',
};

const langToFieldsMap: {} = Object.entries(fieldsToLangMap)
    .filter((pair) => pair[0] !== 'link')
    .reduce((acc, red) => {
        const [name, value] = red;
        if (value) acc[value] = name;
        return acc;
    },      {});

const coordsToString = (coords) =>
    coords[0] && Array.isArray(coords[0])
        ? JSON.stringify(coords[0].map((n) => [n.latitude, n.longitude])).slice(1, -1)
        : '';

const validateStringCoords = (coords) => {
    if (!coords || !coords.trim()) {
        return {
            isValid: true,
            coords: [],
        };
    }
    try {
        const realCoords = JSON.parse(`[${coords}]`);
        if (!Array.isArray(realCoords) || realCoords.some((n) => !n[0] || !n[1])) {
            return {
                isValid: false,
                coords: null,
            };
        }
        return {
            isValid: true,
            coords: [realCoords.map((n) => ({ latitude: n[0], longitude: n[1] }))],
        };
    } catch (err) {
        return {
            isValid: false,
            coords: null,
        };
    }
};

function genCharArray(charA, charZ) {
    let a = [],
        i = charA.charCodeAt(0),
        j = charZ.charCodeAt(0);
    for (; i <= j; ++i) {
        a.push(String.fromCharCode(i).toUpperCase());
    }
    return a;
}

const alphabet = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    'AA',
    'BB',
    'CC',
    'DD',
    'EE',
    'FF',
    'GG',
    'HH',
    'II',
    'JJ',
    'KK',
    'LL',
    'MM',
    'NN',
    'OO',
    'PP',
    'QQ',
    'RR',
    'SS',
    'TT',
    'UU',
    'VV',
    'WW',
    'XX',
    'YY',
    'ZZ',
    'AAA',
    'BBB',
    'CCC',
    'DDD',
    'EEE',
    'FFF',
    'GGG',
    'HHH',
    'III',
    'JJJ',
    'KKK',
    'LLL',
    'MMM',
    'NNN',
    'OOO',
    'PPP',
    'QQQ',
    'RRR',
    'SSS',
    'TTT',
    'UUU',
    'VVV',
    'WWW',
    'XXX',
    'YYY',
    'ZZZ',
];
const availableBooleanValues = [
    { name: '+', value: true },
    { name: '-', value: false },
];
const availableTypeAreaValues = [
    { name: 'GREENFIELD', value: 'GREENFIELD' },
    { name: 'BROWNFIELD', value: 'BROWNFIELD' },
];

const ArrayFieldPairDelimiter = '\\_';

export default class ObjectsDownloadUploadService {
    public getObjectsFromExcel(
        buffer: string | ArrayBuffer,
        municipalAreasMap: any[],
        industriesMap: any[],
        typeOfOwnershipsMap: any[],
        landCategoriesMap: any[],
        landTenuresMap: any[],
        categoriesMap: any[],
        typesMap: any[],
        statusesMap: any[],
        objectStates: any[],
    ) {
        const workbook = xlsx.read(buffer, { type: 'binary' });
        const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], {
            header: 1,
            defval: '',
            blankrows: true,
        });

        return this.getObjectsFromSheet(
            sheetData,
            municipalAreasMap,
            industriesMap,
            typeOfOwnershipsMap,
            landCategoriesMap,
            landTenuresMap,
            categoriesMap,
            typesMap,
            statusesMap,
            objectStates,
        );
    }

    public async getExcelFileFromObjects(
        objects: MapObject[],
        municipalAreas: any[],
        industries: any[],
        typeOfOwnerships: any[],
        landCategories: any[],
        landTenures: any[],
        categories: any[],
        types: any[],
        statuses: any[],
        objectStates: any[],
        languages: any[],
    ) {
        const municipalAreasMap = this.getMap(municipalAreas, 'value', 'name');
        const industriesMap = this.getMap(industries, 'value', 'name');
        const typeOfOwnershipsMap = this.getMap(typeOfOwnerships, 'value', 'name');
        const landCategoriesMap = this.getMap(landCategories, 'value', 'name');
        const landTenuresMap = this.getMap(landTenures, 'value', 'name');
        const categoriesMap = this.getMap(categories, 'value', 'name');
        const booleanMap = this.getMap(availableBooleanValues, 'value', 'name');
        const typesMap = this.getMap(types, 'value', 'name');
        const objectStatesMap = this.getMap(objectStates, 'value', 'name');
        // const stateObjectsMap = this.getMap(stateObjects, 'value', 'name');

        // objects = [objects[0]];

        let workbook = new exceljs.Workbook();
        let sheet = workbook.addWorksheet('Лист 1');

        let fields = [];
        for (const fieldTranslate of Object.values(fieldsToLangMap)) {
            fields.push(fieldTranslate);
        }
        sheet.addRow(fields);

        let i = 1;
        let fieldsMap = {};
        for (const object of objects) {
            let objectData = [];

            let j = 0;
            for (const field of Object.keys(fieldsToLangMap)) {
                fieldsMap[field] = j;
                j++;

                if (field === 'link') {
                    objectData.push(`http://newmap.nn-invest.ru/#/map/${object.id}?card=true`);
                    continue;
                }

                if (this.isTranslatedField(field) && object[field] != null) {
                    objectData.push(
                        LanguageService.getItemBySelectLanguage(object[field], languages),
                    );
                    continue;
                }

                if (field === FIELDS_OBJECT.TAXES || field === FIELDS_OBJECT.FEATURES) {
                    objectData.push(
                        object[field]
                            .map((tax) =>
                                [
                                    LanguageService.getItemBySelectLanguage(
                                        tax.name,
                                        languages,
                                    ).trim(),
                                    LanguageService.getItemBySelectLanguage(
                                        tax.value,
                                        languages,
                                    ).trim(),
                                ]
                                    .join(': ')
                                    .replace('\n', ArrayFieldPairDelimiter),
                            )
                            .join('\n'),
                    );
                    continue;
                }

                if (object[field] || (object[field] != null && object[field] === object[field])) {
                    if (field === FIELDS_OBJECT.TYPE) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(object[field], languages),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.EXPANDABILITY) {
                        objectData.push(booleanMap[object[field]]);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.IS_INVEST_SUPPORT) {
                        objectData.push(booleanMap[object[field]]);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME) {
                        objectData.push(booleanMap[object[field]]);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.POSSIBILITY_PURCHASING) {
                        objectData.push(booleanMap[object[field]]);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.MUNICIPAL_AREA) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(
                                municipalAreasMap[object[field]],
                                languages,
                            ),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.INDUSTRY) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(
                                industriesMap[object[field]],
                                languages,
                            ),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.TYPE_OF_OWNERSHIP) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(
                                typeOfOwnershipsMap[object[field]],
                                languages,
                            ),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.LAND_CATEGORY) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(
                                landCategoriesMap[object[field]],
                                languages,
                            ),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.LAND_TENURE) {
                        objectData.push(
                            LanguageService.getItemBySelectLanguage(
                                landTenuresMap[object[field]],
                                languages,
                            ),
                        );
                        continue;
                    }
                    if (field === FIELDS_OBJECT.CATEGORY) {
                        objectData.push(
                            object[field]
                                ? LanguageService.getItemBySelectLanguage(
                                      object[field].name,
                                      languages,
                                  )
                                : '',
                        );
                        continue;
                    }

                    if (field === FIELDS_OBJECT.STATE_OBJECT) {
                        objectData.push(
                            object[field]
                                ? LanguageService.getItemBySelectLanguage(
                                      object[field].title,
                                      languages,
                                  )
                                : '',
                        );
                        continue;
                    }

                    if (field === FIELDS_OBJECT.STATUS) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }
                    if (field === FIELDS_OBJECT.TYPE_AREA) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.HAZARD_CLASS) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.COMMUNICATION_AND_INTERNET) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.TAXES_FIELD) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.TERRITORIAL_ZONES) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.RESTRICTIONS) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.VISUAL_TYPE) {
                        objectData.push(object[field] ? object[field].name : '');
                        continue;
                    }

                    if (field === FIELDS_OBJECT.COORDS) {
                        objectData.push(coordsToString(object[field]));
                        continue;
                    }

                    objectData.push(object[field]);
                } else {
                    if (field === FIELDS_OBJECT.POWER_SUPPLY) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.GAS_SUPPLY) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.HEAT_SUPPLY) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.WATER_SUPPLY) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.WATER_DISPOSAL) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.CADASTRAL_COST) {
                        objectData.push(0);
                        continue;
                    }
                    if (field === FIELDS_OBJECT.RENT_COST) {
                        objectData.push(0);
                        continue;
                    }

                    objectData.push('');
                }
            }

            sheet.addRow(objectData);
            // console.log("🚀 ~ file: objectDownloadUploadService.ts ~ line 273 ~ ObjectsDownloadUploadService ~ getExcelFileFromObjects ~ objectData", objectData)

            i++;
        }

        for (let i = 1; i < objects.length; i++) {
            // sheet.getCell(this.getCellName(FIELDS_OBJECT.POWER_SUPPLY, i, fieldsMap)).dataValidation = {
            //     type: "decimal",
            //     allowBlank: true
            // };
            // sheet.getCell(this.getCellName(FIELDS_OBJECT.GAS_SUPPLY, i, fieldsMap)).dataValidation = {
            //     type: "decimal",
            //     allowBlank: true
            // };
            // sheet.getCell(this.getCellName(FIELDS_OBJECT.HEAT_SUPPLY, i, fieldsMap)).dataValidation = {
            //     type: "decimal",
            //     allowBlank: true
            // };
            // sheet.getCell(this.getCellName(FIELDS_OBJECT.WATER_SUPPLY, i, fieldsMap)).dataValidation = {
            //     type: "decimal",
            //     allowBlank: true
            // };
            // sheet.getCell(this.getCellName(FIELDS_OBJECT.WATER_DISPOSAL, i, fieldsMap)).dataValidation = {
            //     type: "decimal",
            //     allowBlank: true
            // };
            // if (objects[0].type.value === )
            const type = objects[i].type.value;
            sheet.getCell(this.getCellName(FIELDS_OBJECT.TYPE, i, fieldsMap)).dataValidation = {
                type: 'list',
                allowBlank: false,
                formulae: [`'${Object.values(typesMap).join()}'`],
            };
            sheet.getCell(this.getCellName(FIELDS_OBJECT.CATEGORY, i, fieldsMap)).dataValidation = {
                type: 'list',
                allowBlank: false,
                formulae: [`'${Object.values(categoriesMap).join()}'`],
            };
            sheet.getCell(
                this.getCellName(FIELDS_OBJECT.MUNICIPAL_AREA, i, fieldsMap),
            ).dataValidation = {
                type: 'list',
                allowBlank: true,
                formulae: [`'${Object.values(municipalAreasMap).join()}'`],
            };

            if (this.isAllowField(type, FIELDS_OBJECT.INDUSTRY)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.INDUSTRY, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(industriesMap).join()}'`],
                };
            }
            if (this.isAllowField(type, FIELDS_OBJECT.STATE_OBJECT)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.STATE_OBJECT, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(objectStatesMap).join()}'`],
                };
            }
            sheet.getCell(
                this.getCellName(FIELDS_OBJECT.TYPE_OF_OWNERSHIP, i, fieldsMap),
            ).dataValidation = {
                type: 'list',
                allowBlank: true,
                formulae: [`'${Object.values(typeOfOwnershipsMap).join()}'`],
            };

            if (this.isAllowField(type, FIELDS_OBJECT.LAND_CATEGORY)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.LAND_CATEGORY, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(landCategoriesMap).join()}'`],
                };
            }

            if (this.isAllowField(type, FIELDS_OBJECT.LAND_TENURE)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.LAND_TENURE, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(landTenuresMap).join()}'`],
                };
            }

            if (this.isAllowField(type, FIELDS_OBJECT.EXPANDABILITY)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.EXPANDABILITY, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(booleanMap).join()}'`],
                };
            }

            if (this.isAllowField(type, FIELDS_OBJECT.IS_INVEST_SUPPORT)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.IS_INVEST_SUPPORT, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(booleanMap).join()}'`],
                };
            }
            if (this.isAllowField(type, FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME)) {
                sheet.getCell(
                    this.getCellName(
                        FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
                        i,
                        fieldsMap,
                    ),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(booleanMap).join()}'`],
                };
            }
            if (this.isAllowField(type, FIELDS_OBJECT.POSSIBILITY_PURCHASING)) {
                sheet.getCell(
                    this.getCellName(FIELDS_OBJECT.POSSIBILITY_PURCHASING, i, fieldsMap),
                ).dataValidation = {
                    type: 'list',
                    allowBlank: true,
                    formulae: [`'${Object.values(booleanMap).join()}'`],
                };
            }
        }

        return await workbook.xlsx.writeBuffer();
    }

    private getMap(items, key, value) {
        let map = {};
        for (const item of items) {
            map[item[key]] = item[value];
        }
        return map;
    }

    private isAllowField(type, field) {
        return OBJECT_UPDATE_VALIDATION[type].findIndex((item) => item.field === field) !== -1;
    }

    private getCellName(field, objectIndex, fieldsMap) {
        return `${alphabet[fieldsMap[field]]}${objectIndex}`;
    }

    private isTranslatedField(fieldName: string) {
        return (
            fieldName === FIELDS_OBJECT.TITLE ||
            fieldName === FIELDS_OBJECT.ADDRESS ||
            fieldName === FIELDS_OBJECT.DOP_INFO ||
            fieldName === FIELDS_OBJECT.CONTACT ||
            fieldName === FIELDS_OBJECT.OWNER ||
            fieldName === FIELDS_OBJECT.PHONE ||
            fieldName === FIELDS_OBJECT.PRIVILEGES ||
            fieldName === FIELDS_OBJECT.SPECIALIZATION ||
            fieldName === FIELDS_OBJECT.MANUFACTURED_PRODUCTS ||
            fieldName === FIELDS_OBJECT.WORKPLACES_COUNT ||
            fieldName === FIELDS_OBJECT.FREE_AREAS ||
            fieldName === FIELDS_OBJECT.RESIDENTS_COUNT ||
            fieldName === FIELDS_OBJECT.SPECIAL_PURPOSE ||
            fieldName === FIELDS_OBJECT.PROVISION_TERMS ||
            fieldName === FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY ||
            fieldName === FIELDS_OBJECT.HEAT_SUPPLY ||
            fieldName === FIELDS_OBJECT.GAS_SUPPLY ||
            fieldName === FIELDS_OBJECT.POWER_SUPPLY ||
            fieldName === FIELDS_OBJECT.WATER_SUPPLY ||
            fieldName === FIELDS_OBJECT.WATER_DISPOSAL ||
            fieldName === FIELDS_OBJECT.REAL_ESTATE_ON_SITE ||
            fieldName === FIELDS_OBJECT.USAGE_RESTRICTIONS ||
            fieldName === FIELDS_OBJECT.CADASTRAL_NUMBER ||
            fieldName === FIELDS_OBJECT.HAZARD_CLASS ||
            fieldName === FIELDS_OBJECT.RENT_COST ||
            fieldName === FIELDS_OBJECT.COMMUNICATION_AND_INTERNET ||
            fieldName === FIELDS_OBJECT.TAXES_FIELD ||
            fieldName === FIELDS_OBJECT.TERRITORIAL_ZONES ||
            fieldName === FIELDS_OBJECT.RESTRICTIONS ||
            fieldName === FIELDS_OBJECT.DIRECTION_ACTIVITY ||
            fieldName === FIELDS_OBJECT.SITE ||
            fieldName === FIELDS_OBJECT.NEAREST_CITY ||
            fieldName === FIELDS_OBJECT.SERVICES ||
            fieldName === FIELDS_OBJECT.ADDITIONAL_SERVICES ||
            fieldName === FIELDS_OBJECT.ADMINISTRATOR ||
            fieldName === FIELDS_OBJECT.ADDRESS_ADMINISTRATOR ||
            fieldName === FIELDS_OBJECT.CONTACT_ADMINISTRATOR ||
            fieldName === FIELDS_OBJECT.TIME ||
            fieldName === FIELDS_OBJECT.RESIDENT_CONDITION ||
            fieldName === FIELDS_OBJECT.APPLICATION_FORM
        );
    }

    private getObjectsFromSheet(
        data,
        municipalAreas: any[],
        industries: any[],
        typeOfOwnerships: any[],
        landCategories: any[],
        landTenures: any[],
        categories: any[],
        types: any[],
        statuses: any[],
        objectStates: any[],
    ) {
        const municipalAreasMap = this.getMap(municipalAreas, 'name', 'value');
        const industriesMap = this.getMap(industries, 'name', 'value');
        const typeOfOwnershipsMap = this.getMap(typeOfOwnerships, 'name', 'value');
        const landCategoriesMap = this.getMap(landCategories, 'name', 'value');
        const landTenuresMap = this.getMap(landTenures, 'name', 'value');
        const categoriesMap = this.getMap(categories, 'name', 'value');
        const booleanMap = this.getMap(availableBooleanValues, 'name', 'value');
        const typesMap = this.getMap(types, 'name', 'value');
        const statusesMap = this.getMap(statuses, 'name', 'value');
        const typesAreaMap = {
            Greenfield: 'GREENFIELD',
            Brownfield: 'BROWNFIELD',
        };
        const objectStatesMap = this.getMap(objectStates, 'name', 'value');
        const visualTypesMap = this.getMap(Object.values(VISUAL_TYPE_OBJECT), 'name', 'value');

        const [fieldsNames, ...fieldsValues] = data;
        let objects = [];

        let industriesTest = {};
        let categoriesTest = {};
        let municipalAreasTest = {};
        let typeOfOwnershipsTest = {};
        let landCategoriesTest = {};
        let landTenuresTest = {};

        const currentLang = LanguageService.getSelectLanguage().value;
        for (const objectFields of fieldsValues) {
            // if(!objectFields[1]) {
            //     continue;
            // }

            let newObject = {};
            for (let i = 0; i < fieldsNames.length; i++) {
                const field = langToFieldsMap[fieldsNames[i]];
                const value = objectFields[i];

                if (!field) continue;

                if (this.isTranslatedField(field)) {
                    newObject[field] = {
                        [currentLang]: value,
                    };
                    continue;
                }

                if (field === FIELDS_OBJECT.TAXES || field === FIELDS_OBJECT.FEATURES) {
                    newObject[field] = value.split('\n').map((n) => {
                        const pairDelimiterIndex = n.indexOf(':');
                        return {
                            name: {
                                RUSSIAN: n
                                    .slice(0, pairDelimiterIndex)
                                    .replace(ArrayFieldPairDelimiter, '\n')
                                    .trim(),
                            },
                            value: {
                                RUSSIAN: n
                                    .slice(pairDelimiterIndex + 1)
                                    .replace(ArrayFieldPairDelimiter, '\n')
                                    .trim(),
                            },
                        };
                    });
                    continue;
                }

                if (field === FIELDS_OBJECT.TYPE) {
                    newObject[field] = typesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.EXPANDABILITY) {
                    newObject[field] = booleanMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.IS_INVEST_SUPPORT) {
                    newObject[field] = booleanMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME) {
                    newObject[field] = booleanMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.POSSIBILITY_PURCHASING) {
                    newObject[field] = booleanMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.MUNICIPAL_AREA) {
                    newObject[field] = municipalAreasMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.INDUSTRY) {
                    newObject[field] = industriesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.TYPE_OF_OWNERSHIP) {
                    newObject[field] = typeOfOwnershipsMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.LAND_CATEGORY) {
                    newObject[field] = landCategoriesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.LAND_TENURE) {
                    newObject[field] = landTenuresMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.CATEGORY) {
                    newObject[field] = categoriesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.STATE_OBJECT) {
                    newObject[field] = objectStatesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.STATUS) {
                    newObject[field] = statusesMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.TYPE_AREA) {
                    newObject[field] = typesAreaMap[value];
                    continue;
                }
                if (field === FIELDS_OBJECT.DISTANCE_FROM_ROAD) {
                    newObject[field] =
                        value !== null &&
                        value !== undefined &&
                        value !== 'null' &&
                        value !== 'undefined'
                            ? value
                            : '';
                    continue;
                }
                if (field === FIELDS_OBJECT.VISUAL_TYPE) {
                    newObject[field] = visualTypesMap[value];
                    continue;
                }

                if (field === FIELDS_OBJECT.COORDS) {
                    const validateState = validateStringCoords(value);
                    newObject[field] = validateState.coords;
                    continue;
                }

                if (typeof value === 'string' && /^\d+\.?,?\d+$/.test(value.trim())) {
                    newObject[field] = parseFloat(value.trim().replace(',', '.'));
                    continue;
                }

                newObject[field] = value !== null && value !== undefined ? value : null;
                // clearObject[field] = value;
            }

            let newDTOObject = new MapObject(newObject).convertToDTO();
            objects.push(newDTOObject);
        }

        return objects;
    }
}
