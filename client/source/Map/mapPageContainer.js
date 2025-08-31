/*global ymaps*/

// import axios from "axios";
import $ from 'jquery';
// import { differenceWith, findIndex, groupBy } from "lodash";
import { connect } from 'react-redux';
// import { useLocation } from "react-router-dom";
import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
// import { OBJECT_UPDATE_VALIDATION } from "source/Admin/services/objectUpdateValidation";
import SVGInjector from 'svg-injector';
// import { WsReactBaseService } from "ws-react-base-components";
import { getAvailable as getAvailableIndustries } from '../Admin/actions/industriesActions';
import { getAvailable as getAvailableLandCategories } from '../Admin/actions/landCategoriesActions';
import { getAvailable as getAvailableLandTenures } from '../Admin/actions/landTenuresActions';
// import * as municipalAreaActions from '../Admin/actions/municipalAreaActions';
// import * as municipalAreasActions from "../Admin/actions/municipalAreaActions";
import { getAvailable as getAvailableMunicipalAreas } from '../Admin/actions/municipalAreaActions';
import * as objectActions from '../Admin/actions/objectActions';
// import * as objectLayerActions from "../Admin/actions/objectLayerActions";
import { getAvailable as getAvailableTypeOfOwnerships } from '../Admin/actions/typeOfOwnershipsActions';
import * as languageActions from '../Global/actions/languageActions';
import { BASE_STATUS } from '../Global/enums/baseStatus';
import { LanguageService } from '../Global/services/languageService';
import { TemplateService } from '../Global/services/templateService';
import { UtilService } from '../Global/services/utilService';
import { globalConfig } from '../config/globalConfig';
import ObjectMultiCluster from './ObjectMultiCluster';
import * as categoriesActions from './actions/categoriesActions';
import * as mapActions from './actions/mapActions';
import { MapParentComponent } from './components/mapParentComponent/mapParentComponent';
import { TYPE_OBJECT } from './enums/typeObject';
import { VISUAL_TYPE_OBJECT } from './enums/visualTypeObject';
import {
    investRussiaLayers,
    investRussiaLayersItem,
    mapCategoryToLayer,
    generatePlacemarkPropsByCategory,
    LAYER_TYPE,
} from './layerInitializer';
// investSupportLayer
// objectLayersItem
import { MapService } from './service/mapService';
import { template } from './templates';
import { initDisabledTypes } from './templates/municipalAreaCenters';
import { generatePlacemarkProps } from 'source/Map/layerInitializer';
import { municipalAreaCenters } from './templates/municipalAreaCenters';
import { MRSKObjectLayer } from './layerInitializer';
import { differenceWith, findIndex } from 'lodash';

class MapPage extends MapParentComponent {
    constructor(params) {
        super(params, {
            isContainer: true,
            isMainPage: true,
        });

        this.state = {
            filterCategories: null,
            rosreestr: null,
            saveCategories: [],
            selectedCategories: [],
            saveSelectedCategories: [],
            leftView: this.initLeftView(),
            openLayerSelected: false,
            openAllLayerSelected: false,
            openCoverageLayerSelected: false,
            disabledZoomIn: false,
            disabledZoomOut: false,
            showSelectLanguage: false,
            showMobileContextMenu: false,
            searchString: '',
            searchItems: [],
            searchPageNo: 0,
            searchPageSize: 20,
            searchTotalCount: 0,
            isSelectedCategoryElements: {
                value: false,
                timestamp: Date.now(),
            },
            selectedObject: null,
            selectedMunicipalArea: null,
            sharedLink: null,
            // Флаги для показа информации (собственник,
            // контактный телефон) в карточке объекта
            showOwner: false,
            showPhone: false,
            // Доступные WMS слои
            availableWMSLayers: [],
            mapObjectsList: [],
            subCategoriesFilters: {
                excludeTypes: initDisabledTypes,
            },
            preExpandedCategories: [],

            isShowViewMode: false,
            isShowLayerSelect: false,
            isShowCoverageLayerSelect: false,
            isShowFullObjectinfoDialog: false,
            categoriesCounts: {},
            categoriesShowState: {},

            isFirstUpdateCategories: true,
            industries: [],
            landCategories: [],
            landTenures: [],
            municipalAreas: [],
            typeOfOwnerships: [],
            objectLayers: [],
            // Все доступные Мун. зоны, чтобы искать по id
            allAvailableMunicipalAreas: [],
            count: 0,
            linearCategories: [
                TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value,
                TYPE_OBJECT.RAILWAY.value,
                TYPE_OBJECT.ELECTRICITY_OBJECT.value,
            ],
        };

        this.swipeMobilePopupCallback = this.swipeMobilePopup.bind(this);
    }

    get languageImagePath() {
        return (
            '/assets/images/language/' +
            (LanguageService.getSelectLanguage()
                ? LanguageService.getSelectLanguage().value
                : !!this.props.language.languages && !!this.props.language.languages.length
                ? this.props.language.languages.filter((el) => !!el.default)[0].value
                : '') +
            '.png'
        );
    }

    // get initDisabledTypes()  {
    //     return [TYPE_OBJECT.MINERAL.value, TYPE_OBJECT.ENGINEERING.value];
    // }

    handlePlacemarkClick = (event, investObjectManager) => {
        const id = event.get('objectId');
        const eventType = event.get('type');
        const investObject = investObjectManager.objects.getById(id);
        const layerCategoryObject = this.investObjectManager.objects.getById(id);
        const searchObject = this.state.searchItems.find((n) => n.item.id === id);
        if (layerCategoryObject) {
            const currentItem = (
                this.layerCategoryCache[layerCategoryObject.properties.parentCategoryId] || []
            ).find((n) => n.item.id === id);
            if (currentItem) this.clickOnMapObject(this.state.mapObjectsList, currentItem);
            return;
        }
        if (searchObject) {
            if (this.state.searchItems && this.state.searchItems.length) {
                this.setSelectedItem(searchObject);
            }
            this.clickOnMapObject(this.state.mapObjectsList, searchObject);
            return;
        }
        if (investObject) {
            if (eventType === 'click') this.closeFullInfoMarkerMobile();
            investObjectManager.objects.setObjectOptions(
                id,
                generatePlacemarkProps(investObject.properties.icon, eventType === 'click'),
            );
        }
    };

    fitBoundsToMunicipalArea(previousMunId, munAreaId) {
        if (munAreaId === 'a2ddd4a7-d9d2-443d-b54a-5875f509bd35')
            munAreaId = '0e844fe0-6123-464c-8aa7-a650b44d08fa';
        if (previousMunId === 'a2ddd4a7-d9d2-443d-b54a-5875f509bd35')
            previousMunId = '0e844fe0-6123-464c-8aa7-a650b44d08fa';
        if (previousMunId) {
            this.geoJsonLayerYandex.objects.setObjectOptions(previousMunId, {
                strokeWidth: 1,
            });
        }
        if (!munAreaId) return;
        this.geoJsonLayerYandex.objects.setObjectOptions(munAreaId, {
            strokeWidth: 3,
        });
        if (munAreaId === '0e844fe0-6123-464c-8aa7-a650b44d08fa')
            munAreaId = 'a2ddd4a7-d9d2-443d-b54a-5875f509bd35';
        if (previousMunId === '0e844fe0-6123-464c-8aa7-a650b44d08fa')
            previousMunId = 'a2ddd4a7-d9d2-443d-b54a-5875f509bd35';
        if (!munAreaId || !municipalAreaCenters[munAreaId]) return;
        const currentBounds = municipalAreaCenters[munAreaId].bounds;
        setTimeout(
            () => this.map.setBounds(currentBounds, { useMapMargin: true, duration: 500 }),
            50,
        );
    }

    fetch() {
        // let supportMatch = window.location.hash.match(/support=true/g);
        Promise.all([
            getAvailableMunicipalAreas(),
            categoriesActions.getCategoryGroups({ language: 'RUSSIAN', pageNo: 0, pageSize: 1000 }),
        ])
            .then((res) => {
                this.props.categoriesActions.setReduxCategoryGroups(res[1].items);
                const categoryLayers = res[1].items
                    .filter(
                        (item) =>
                            item.category &&
                            item.status.value === BASE_STATUS.ACTIVE.value &&
                            initDisabledTypes.includes(item.category.value),
                    )
                    .map((item) => {
                        item.child = item.child.filter(
                            (n) => n.status.value === BASE_STATUS.ACTIVE.value,
                        );
                        return item;
                    });
                this.setState({
                    availableWMSLayers: [
                        // TODO: Показывает слой с поддержкой
                        //investSupportLayer(!!supportMatch),
                        MRSKObjectLayer(),
                        ...investRussiaLayers.map(investRussiaLayersItem),
                        ...categoryLayers.map(mapCategoryToLayer),
                        ...(this.state.availableWMSLayers || []),
                    ],
                });
                const handler = (e) => {
                    const objectId = e.get('objectId');
                    let item = null;
                    if (this.state.searchItems && this.state.searchItems.length) {
                        item = this.state.searchItems.find((n) => n.item.id === objectId);
                        this.setSelectedItem(item);
                    } else {
                        item = this.state.mapObjectsList.find((n) => n.item.id === objectId);
                    }

                    this.clickOnMapObject(this.state.mapObjectsList, item);
                };
                const investManagers = [
                    this.investObjectManager,
                    this.additionalInvestObjectManager,
                ];
                investManagers.forEach((investObjectManager) => {
                    investObjectManager.objects.events.add('click', (e) =>
                        this.handlePlacemarkClick(e, investObjectManager),
                    );
                    investObjectManager.objects.balloon.events.add('close', (e) =>
                        this.handlePlacemarkClick(e, investObjectManager),
                    );
                });
                this.markerLayerYandex = new ObjectMultiCluster(
                    res[0].items,
                    this.map,
                    handler,
                    this.investObjectManager,
                    this,
                );
            })
            // eslint-disable-next-line no-console
            .catch((err) => console.log(err));
        Promise.all([
            getAvailableIndustries(),
            getAvailableLandCategories(),
            getAvailableLandTenures(),
            getAvailableMunicipalAreas(),
            getAvailableTypeOfOwnerships(),
        ])
            .then((res) => {
                this.setState({
                    industries: res[0].items,
                    landCategories: res[1].items,
                    landTenures: res[2].items,
                    allAvailableMunicipalAreas: res[3].items,
                    municipalAreas: res[3].items,
                    typeOfOwnerships: res[4].items,
                });
            })
            // eslint-disable-next-line no-console
            .catch((err) => console.log(err));
    }

    UNSAFE_componentWillMount() {
        //this.updateObjectCategories();
        this.setState({
            preExpandedCategories: [0],
        });

        document.addEventListener(
            'show-full-object-info',
            () => {
                this.setState({ isShowFullObjectinfoDialog: true });
            },
            false,
        );

        document.addEventListener(
            'search-by-subcategories',
            async (e) => {
                let temp = Object.assign({}, this.state.subCategoriesFilters);
                if (e.detail.params) {
                    temp.params = Object.assign(temp.params ? temp.params : {}, e.detail.params);
                }
                if (e.detail.municipalArea !== undefined) {
                    this.fitBoundsToMunicipalArea(temp.municipalArea, e.detail.municipalArea);
                    temp.municipalArea = e.detail.municipalArea;
                }
                if (e.detail.landCategory !== undefined) {
                    temp.landCategory = e.detail.landCategory;
                }
                if (e.detail.isInvestSupport !== undefined) {
                    temp.isInvestSupport = e.detail.isInvestSupport;
                }
                if (e.detail.layer !== undefined) {
                    if (e.detail.layer.type === 'replace') {
                        temp.layer = e.detail.layer.value || [];
                    } else if (e.detail.layer.type === 'on') {
                        temp.layer = Array.isArray(temp.layer)
                            ? [...new Set([...e.detail.layer.value, ...temp.layer])]
                            : e.detail.layer.value;
                    } else if (e.detail.layer.type === 'off') {
                        temp.layer = Array.isArray(temp.layer)
                            ? temp.layer.filter((n) => !e.detail.layer.value.includes(n))
                            : [];
                    }
                }
                this.setState({ subCategoriesFilters: temp }, () => this.getObjectsList());
            },
            false,
        );

        document.addEventListener(
            'change-selects',
            (e) => {
                let newState = Object.assign({}, e.detail);
                if (newState.isShowLayerSelect === undefined) {
                    newState.isShowLayerSelect = false;
                }
                if (newState.isShowViewMode === undefined) {
                    newState.isShowViewMode = false;
                }
                if (newState.isShowCoverageLayerSelect === undefined) {
                    newState.isShowCoverageLayerSelect = false;
                }

                this.setState(newState);
            },
            false,
        );

        document.addEventListener(
            'select-object',
            (e) => {
                const item = e.detail;
                this.clickOnMapObject(this.state.mapObjectsList, item, true);
            },
            false,
        );

        document.addEventListener(
            'toggle-selected-object-in-category',
            (e) => {
                let category = e.detail.item;
                // Некоторые категории отображаются через слои, поэтому isSelect ищется в availableWMSLayers
                const categoryLayers = this.state.availableWMSLayers.filter(
                    (n) => n.type === LAYER_TYPE.CATEGORY,
                );
                const id = category.id;

                e.detail.items = e.detail.items.map((n) => {
                    const currentCategoryLayer = categoryLayers.find(
                        (layer) => layer.item.id === n.id,
                    );
                    if (currentCategoryLayer) {
                        n.child = n.child.map((m) => {
                            m.isSelected = !!currentCategoryLayer.on;
                            return m;
                        });
                        n.isSelected = n.child.some((child) => child.isSelected);
                    }
                    return n;
                });

                const newCategories = e.detail.items.reduce((acc, item) => {
                    acc[item.id] = !!item.isSelected;

                    item.child.forEach((n) => {
                        acc[n.id] = !!n.isSelected;
                    });
                    return acc;
                }, {});

                if (newCategories[id] === false) {
                    let ids = category.parentId
                        ? [category.id]
                        : e.detail.items
                              .find((n) => n.id === id)
                              .child.filter((n) => !n.isSelected)
                              .map((item) => item.id);
                    this.hideSelectedObjectsInCategoryOnMap(ids);
                } else {
                    let ids = category.parentId
                        ? [category.id]
                        : e.detail.items
                              .find((n) => n.id === id)
                              .child.filter((n) => n.isSelected)
                              .map((item) => item.id);
                    this.showSelectedObjectsInCategoryOnMap(ids);
                }

                // if (categoryLayers.some(layer => layer.item.id === id) && !this.state.mapObjectsList.some(n => n.item.category.id === id)) {
                //     this.getObjectsList();
                // }

                // this.state.subCategoriesFilters.excludeTypes = e.detail.items.filter(item => categoryLayers.some(n => n.item.id === item.id && item.isSelected)).map(n => n.category.value).length ? undefined : ["PROPERTY"];

                this.setState({ categoriesShowState: newCategories });
            },
            false,
        );
        this.fetch();
        this.props.mapActions.toggleShowFullInfoMarkerMobile();
    }

    componentDidMount() {
        super.componentDidMount();
        this.loadLanguages();

        this.geoJsonLayerYandex.objects.events.add('click', (e) => {
            const municipalAreaId = e.get('objectId');
            const item = this.state.allAvailableMunicipalAreas.find(
                (n) => n.id === municipalAreaId || n._id === municipalAreaId,
            );
            if (item) {
                this.clickOnMunicipalArea(item);
            }
        });
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.checkSelectLanguage();
        if (!newProps.categories.length || !newProps.language?.languages?.length) {
            return;
        }

        const filteredCategories = newProps.categories
            .filter((item) => item.status.value === BASE_STATUS.ACTIVE.value)
            .map((item) =>
                Object.assign(item, {
                    child: item.child.filter(
                        (item) => item.status.value === BASE_STATUS.ACTIVE.value,
                    ),
                }),
            );

        let query = new URLSearchParams(newProps.location.search);
        const isCard = query.get('card');
        const saveId = newProps.match.params.saveId;

        if (saveId && !isCard) {
            this.renderSaveParams(this.props.match.params.saveId, filteredCategories);
        } else {
            const newFilteredCategories = filteredCategories.map((item) =>
                Object.assign(item, {
                    isSelected:
                        item.category && initDisabledTypes.includes(item.category.value)
                            ? false
                            : true, //!item.category || !this.state.linearCategories.includes(item.category.value),
                    child: item.child.map((n) =>
                        Object.assign(n, {
                            isSelected:
                                item.category && initDisabledTypes.includes(item.category.value)
                                    ? false
                                    : true,
                        }),
                    ), //!item.category || !this.state.linearCategories.includes(item.category.value)
                }),
            );
            this.setState({
                filterCategories: newFilteredCategories,
            });
        }
    }

    componentWillUnmount() {
        location.reload();
    }

    /**
     * Инициализируем положение меню
     */
    initLeftView() {
        if (TemplateService.isNn()) return false;
        return !!this.widthMD();
    }

    /**
     * Подгрузить языки
     */
    loadLanguages() {
        if (!!this.props.language.languages && !!this.props.language.languages.length) {
            return;
        }
        this.props.languageActions.list();
    }

    /**
     * Проверить выставлен ли язык
     */
    checkSelectLanguage() {
        LanguageService.getSelectLanguage()
            ? LanguageService.getSelectLanguage()
            : LanguageService.setSelectLanguage(
                  this.props.language.languages.filter((el) => !!el.default)[0],
              );
        this.forceUpdate();
    }

    /**
     * Получить самых последних детей в категории
     * @param {*} category
     */
    getLastChildFromCategory(category) {
        if (!category.child.length) {
            return [category];
        }
        let array = [];
        category.child.forEach((item) => {
            let lastChild = this.getLastChildFromCategory(item);
            array = array.concat(lastChild);
        });
        return array;
    }

    collectCategoryChildren(categories, onlyChildren = false) {
        return categories.reduce((acc, item) => {
            if (!onlyChildren) {
                acc.push({ id: item.id });
            }

            item.child.forEach((n) => {
                acc.push({ id: n.id });
            });
            return acc;
        }, []);
    }

    /**
     * Обновление категорий
     */
    updateObjectCategories() {
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    /**
     * Получить параметры фильтрации списка объектов
     */
    collectFilterValues() {
        return {
            ids: this.state.selectedCategories,
        };
    }

    /**
     * Получить список объектов и преобразовать его
     */
    getObjectsList = (objectId) => {
        const params = this.state.subCategoriesFilters;

        const diffFunction = (arrVal, othVal) => arrVal === othVal;
        let toAdd = differenceWith(
            this.state.selectedCategories,
            this.state.saveSelectedCategories,
            diffFunction,
        );
        let toRemove = differenceWith(
            this.state.saveSelectedCategories,
            this.state.selectedCategories,
            diffFunction,
        );
        this.setState({ saveSelectedCategories: this.copyObject(this.state.selectedCategories) });

        if (toRemove.length) {
            this.state.mapObjectsList.forEach((mapObj) =>
                findIndex(toRemove, (el) => el === mapObj.item.category.id) > -1
                    ? (mapObj.show = false)
                    : null,
            );
            this.hideAllObjectsByMap(true);
            // посмотреть
        }
        if (toAdd.length || Object.keys(params).length > 0) {
            // и тут
            return this.promiseWithLoading(categoriesActions.getObjects(params)).then((res) => {
                this.updateObjectsMap(res, objectId);
            });
        }
        return this.promiseWithLoading(categoriesActions.getObjects({ ...params })).then((res) => {
            this.hideAllObjectsByMap();
            this.updateObjectsMap(res, objectId);
        });
    };

    /**
     * Хэндлер изменения значения фильтра
     */
    changeCategoryFilter = (filterValue) => {
        this.setState({ selectedCategories: filterValue.map((item) => item.id) });
    };

    /**
     * Преобразовать список объектов
     */
    updateObjectsMap(objects) {
        // this._objectId = objectId;
        // let newObjects = Array.from(this.state.mapObjectsList);
        // let indexes = [];
        // objects.forEach((item) => {
        //     let index = findIndex(newObjects, (el) => el.item.id === item.id);
        //     if (index > -1) {
        //         indexes.push(index);
        //         newObjects[index].show = true;
        //         newObjects[index].allowByFilter = true;
        //     } else {
        //         newObjects = this.createMapObject(item, newObjects);
        //         newObjects[newObjects.length - 1].allowByFilter = true;
        //     }
        // });

        const markersToAdd = [];
        const markersToRemove = [];
        let newObjects = [];

        objects.forEach((item) => {
            newObjects = this.createMapObject(item, newObjects);
            newObjects[newObjects.length - 1].allowByFilter = true;
        });

        newObjects.forEach((mapObj, index) => {
            // if (this.state.mapObjectsList.length && !indexes.includes(index)) {
            //     newObjects[index].show = false;
            //     newObjects[index].allowByFilter = false;
            // }
            if (newObjects[index].marker) {
                if (
                    newObjects[index].show &&
                    (this.state.categoriesShowState[newObjects[index].item.category.id] === true ||
                        this.state.categoriesShowState[newObjects[index].item.category.id] ===
                            undefined)
                ) {
                    markersToAdd.push(newObjects[index]);
                } else {
                    markersToRemove.push(newObjects[index]);
                }
            }
        });
        this.markerLayerYandex.remove(markersToRemove);
        this.markerLayerYandex.add(markersToAdd);

        let query = new URLSearchParams(this.props.location.search);
        const isCard = query.get('card');
        if (this.state.isFirstUpdateCategories && this.props.match.params.saveId && isCard) {
            const foundedItem = newObjects.find(
                (n) => n.item.id === this.props.match.params.saveId,
            );
            if (foundedItem) {
                this.clickOnMapObject(newObjects, foundedItem, true);
            }
        }
        this.setState(
            {
                mapObjectsList: newObjects,
            },
            () => {
                this.updateObjectCategoriesCount(objects);
            },
        );
    }

    async updateObjectCategoriesCount(objects) {
        let countByCategories = {};

        let initNotShowCategories = [];
        let parentCategories = this.state.filterCategories.reduce((acc, item) => {
            acc[item.id] = item.child.map((n) => n.id);
            if (item.category.value && initDisabledTypes.includes(item.category.value))
                initNotShowCategories.push(...acc[item.id]);
            return acc;
        }, {});

        for (const parentId in parentCategories) {
            for (const categoryId of parentCategories[parentId]) {
                countByCategories[categoryId] = 0;
            }
        }

        for (const object of objects) {
            if (countByCategories[object.category.id] === undefined) {
                countByCategories[object.category.id] = 0;
            }
            countByCategories[object.category.id]++;
        }

        for (const parentId in parentCategories) {
            for (const categoryId of parentCategories[parentId]) {
                if (countByCategories[parentId] === undefined) {
                    countByCategories[parentId] = 0;
                }
                countByCategories[parentId] +=
                    countByCategories[categoryId] !== undefined ? countByCategories[categoryId] : 0;
            }
        }
        const categoriesShowState = this.state.categoriesShowState;
        let query = new URLSearchParams(this.props.location.search);
        const isCard = query.get('card');

        if (!(this.state.isFirstUpdateCategories && this.props.match.params.saveId && !isCard)) {
            for (const key in countByCategories) {
                if (initNotShowCategories.includes(key)) {
                    if (this.state.isFirstUpdateCategories) {
                        categoriesShowState[key] = false;
                    }
                    continue;
                }
                if (
                    countByCategories[key] === 0 &&
                    (this.state.categoriesCounts[key] === undefined ||
                        this.state.categoriesCounts[key])
                ) {
                    categoriesShowState[key] = false;
                } else if (countByCategories[key] > 0 && !this.state.categoriesCounts[key]) {
                    categoriesShowState[key] = true;
                }
            }
            this.setState({ isFirstUpdateCategories: false });
        } else {
            // TODO: Если каунт 0,то поставим в фолс
            for (const key in countByCategories) {
                if (countByCategories[key] === 0) {
                    categoriesShowState[key] = false;
                }
            }
            this.setState({ isFirstUpdateCategories: false });
        }
        const selected = Object.keys(categoriesShowState).filter((key) => categoriesShowState[key]);
        const notSelected = Object.keys(categoriesShowState).filter(
            (key) => !categoriesShowState[key],
        );
        this.hideSelectedObjectsInCategoryOnMap(notSelected);
        this.showSelectedObjectsInCategoryOnMap(selected);

        this.setState({
            categoriesShowState: categoriesShowState,
            categoriesCounts: countByCategories,
        });
    }

    recursiveChangeOvjectsCountByCategoryId(categories, countByCategories) {
        return categories.map((category) => {
            let newCategory = { ...category };

            newCategory.objectsCount =
                countByCategories[newCategory.id] !== undefined
                    ? countByCategories[newCategory.id]
                    : newCategory.objectsCount;
            this.recursiveChangeOvjectsCountByCategoryId(newCategory.child, countByCategories);

            return newCategory;
        });
    }

    clearAllObjectOnMap() {
        this.markerLayerYandex.remove(this.state.searchItems.filter((item) => !!item.marker));
        this.lineLayerYandex.removeAll();
        this.polygonLayerYandex.removeAll();
    }

    /**
     * Создаём элемент на карте
     * @param {*} item
     * @param {*} array
     */
    createMapObject(item, array, notShow = false) {
        let visualType = item.visualType.value ? item.visualType.value : item.visualType;
        if (visualType === VISUAL_TYPE_OBJECT.POINT.value) {
            array.push({
                item: item,
                show: !notShow,
                isLinear: item.type && this.state.linearCategories.includes(item.type.value),
                marker: this.createMarker(item),
            });
        }
        if (visualType === VISUAL_TYPE_OBJECT.POLYGON.value) {
            let polygon = this.createPolygon(item);
            array.push({
                item: item,
                show: !notShow,
                polygon: polygon,
                isLinear: item.type && this.state.linearCategories.includes(item.type.value),
                marker: this.createMarkerFromPolygon(item),
            });
        }
        if (visualType === VISUAL_TYPE_OBJECT.LINE.value) {
            let line = this.createLine(item);
            array.push({
                item: item,
                show: !notShow,
                line: line,
                isLinear: item.type && this.state.linearCategories.includes(item.type.value),
                marker: this.createMarkerFromLine(item),
            });
        }
        return array;
    }

    /**
     * Развыбрать маркер
     */
    hideSelectObject = () => {
        if (this.state.selectedObject) {
            this.markerLayerYandex.setObjectOptions(this.state.selectedObject.item, {
                iconLayout: ymaps.templateLayoutFactory.createClass(
                    this.getMarkerTemplate({ mapObj: this.state.selectedObject.item }),
                ),
            });
            const investManagers = [this.investObjectManager, this.additionalInvestObjectManager];
            investManagers.forEach((investObjectManager) => {
                investObjectManager.objects.setObjectOptions(
                    this.state.selectedObject.item.id,
                    generatePlacemarkProps(this.state.selectedObject.marker.properties.icon, false),
                );
            });
        }
        this.setState({ selectedObject: null, selectedMunicipalArea: null });
    };

    linkToCadastre = (cadastreNumberString, cadastreId, type) => {
        if (!cadastreNumberString || !cadastreId || !type) return null;
        return `https://pkk.rosreestr.ru/#/search?text=${encodeURIComponent(
            cadastreNumberString,
        )}&opened=${encodeURIComponent(cadastreId)}&type=${type}`;
    };
    _line;

    /**
     * Клик на объект на карте (маркер, линия, полигон)
     */
    clickOnMapObject(arrayObject, item, fromSearch = false) {
        const investManagers = [this.investObjectManager, this.additionalInvestObjectManager];
        investManagers.forEach((investObjectManager) => {
            investObjectManager.objects.balloon.close(true);
        });
        if (this.state.selectedMunicipalArea) {
            this.unSelectedMunicipalAreaContact();
        }

        objectActions.getObjectById(item.item.id).then((entity) => {
            if (!this.state.selectedObject) return;
            this.setState({
                selectedObject: {
                    ...item,
                    item: entity,
                    loadingData: false,
                },
            });
            objectActions.rkkInfo(entity.cadastralNumber).then((response) => {
                if (!this.state.selectedObject) return;
                this.setState({
                    selectedObject: {
                        ...item,
                        item: entity,
                        loadingData: false,
                        rosreestr: response,
                        cadastreExternalLink: response
                            ? this.linkToCadastre(response.cn, response.id, response.type)
                            : null,
                    },
                });
            });
        });

        if (this.state.selectedObject && this.state.selectedObject.polygon) {
            this.polygonLayerYandex.remove(this.state.selectedObject.polygon);
        }
        if (this.state.selectedObject && this.state.selectedObject.line) {
            this.lineLayerYandex.remove(this.state.selectedObject.line);
        }
        if (this.state.selectedObject && this.state.selectedObject.marker) {
            this.markerLayerYandex.setObjectOptions(this.state.selectedObject.item, {
                iconLayout: ymaps.templateLayoutFactory.createClass(
                    this.getMarkerTemplate({ mapObj: this.state.selectedObject.item }),
                ),
            });
            investManagers.forEach((investObjectManager) => {
                investObjectManager.objects.setObjectOptions(
                    this.state.selectedObject.item.id,
                    generatePlacemarkProps(this.state.selectedObject.marker.properties.icon, false),
                );
            });
        }

        this.markerLayerYandex.setObjectOptions(item.item, {
            iconLayout: ymaps.templateLayoutFactory.createClass(
                this.getMarkerTemplate({ mapObj: item.item, isActive: true }),
            ),
        });
        investManagers.forEach((investObjectManager) => {
            investObjectManager.objects.setObjectOptions(
                item.item.id,
                generatePlacemarkProps(item.marker.properties.icon, true),
            );
        });

        this.setState({
            selectedObject: {
                ...item,
                loadingData: true,
            },
            showOwner: false,
            showPhone: false,
        });
        //console.log(this.state.selectedObject);

        if (item.polygon) {
            this.polygonLayerYandex.add(item.polygon);
        }
        if (item.line) {
            this.lineLayerYandex.add(item.line);
        }

        setTimeout(() => {
            this.mapCenterOnObject(item, fromSearch);
        });
    }

    clickOnMunicipalArea(item) {
        if (this.state.selectedObject) {
            this.unSelectedObject();
        }
        if (this.state.selectedMunicipalArea) {
            this.geoJsonLayerYandex.objects.setObjectOptions(this.state.selectedMunicipalArea._id, {
                strokeWidth: 1,
            });
        }
        this.setState({
            selectedMunicipalArea: item,
        });
    }

    /**
     * Снять выделение объекта
     */
    unSelectedObject() {
        const investManagers = [this.investObjectManager, this.additionalInvestObjectManager];

        if (this.state.selectedObject && this.state.selectedObject.polygon) {
            this.polygonLayerYandex.remove(this.state.selectedObject.polygon);
        }
        if (this.state.selectedObject && this.state.selectedObject.line) {
            this.lineLayerYandex.remove(this.state.selectedObject.line);
        }
        if (this.state.selectedObject && this.state.selectedObject.marker) {
            this.markerLayerYandex.setObjectOptions(this.state.selectedObject.item, {
                iconLayout: ymaps.templateLayoutFactory.createClass(
                    this.getMarkerTemplate({ mapObj: this.state.selectedObject.item }),
                ),
            });
            investManagers.forEach((investObjectManager) => {
                investObjectManager.objects.setObjectOptions(
                    this.state.selectedObject.item.id,
                    generatePlacemarkProps(this.state.selectedObject.marker.properties.icon, false),
                );
            });
        }

        this.setState({
            selectedObject: null,
            showOwner: false,
            showPhone: false,
        });
    }

    unSelectedMunicipalAreaContact() {
        if (this.state.selectedMunicipalArea) {
            this.geoJsonLayerYandex.objects.setObjectOptions(this.state.selectedMunicipalArea._id, {
                strokeWidth: 1,
            });
        }

        this.setState({
            selectedMunicipalArea: null,
            showOwner: false,
            showPhone: false,
        });
    }

    getLeftPadding() {
        const isMobile = window.screen.width <= 990;
        return !isMobile ? (!this.state.leftView ? 760 : 464) : 0;
    }

    getBottomPadding() {
        const isMobile = window.screen.width <= 990;
        return !isMobile ? 0 : 173;
    }

    /**
     * Установить центр карты на объекте
     */
    mapCenterOnObject(item, fromSearch = false) {
        switch (item.item.visualType.value) {
            // Ставим в центре доступной части карты
            case VISUAL_TYPE_OBJECT.POINT.value: {
                const toGlobal = ymaps.util.bounds.toGlobalPixelBounds(
                    [item.marker.geometry.coordinates, item.marker.geometry.coordinates],
                    fromSearch ? this.MAX_ZOOM : this.map.getZoom(),
                );
                const mapToGlobal = toGlobal.map((n) => [
                    n[0] - this.getLeftPadding() / 2,
                    n[1] + this.getBottomPadding() / 2,
                ]);
                const bounds = ymaps.util.bounds.fromGlobalPixelBounds(
                    mapToGlobal,
                    fromSearch ? this.MAX_ZOOM : this.map.getZoom(),
                );
                if (fromSearch) {
                    this.map.setCenter(bounds[0], this.MAX_ZOOM, { duration: 300 });
                } else {
                    this.map.panTo(bounds[0], { duration: 300 });
                }
                break;
            }
            // Ставим в центре доступной части карты с максимальным зумом для отображения, если зум максимальный === 18, то рассчитываем центр по аналогии с точкой
            case VISUAL_TYPE_OBJECT.LINE.value: {
                const coords = ymaps.util.bounds.fromPoints(item.line.geometry.coordinates);
                let { center, zoom } = ymaps.util.bounds.getCenterAndZoom(
                    coords,
                    [window.innerWidth, window.innerHeight],
                    undefined,
                    { margin: [0, 0, this.getBottomPadding(), this.getLeftPadding()] },
                );
                if (zoom > 17) {
                    zoom = 18;
                    const toGlobal = ymaps.util.bounds.toGlobalPixelBounds(coords, zoom);
                    const mapToGlobal = toGlobal.map((n) => [
                        n[0] - this.getLeftPadding() / 2,
                        n[1] + this.getBottomPadding() / 2,
                    ]);
                    const bounds = ymaps.util.bounds.fromGlobalPixelBounds(mapToGlobal, zoom);
                    center = ymaps.util.bounds.getCenter(bounds);
                }
                this.map.setCenter(center, zoom, { duration: 300 });
                break;
            }
            // Ставим в центре доступной части карты с максимальным зумом для отображения, если зум максимальный === 18, то рассчитываем центр по аналогии с точкой
            case VISUAL_TYPE_OBJECT.POLYGON.value: {
                const coords = ymaps.util.bounds.fromPoints(item.polygon.geometry.coordinates[0]);
                let { center, zoom } = ymaps.util.bounds.getCenterAndZoom(
                    coords,
                    [window.innerWidth, window.innerHeight],
                    undefined,
                    { margin: [0, 0, this.getBottomPadding(), this.getLeftPadding()] },
                );
                if (zoom > 17) {
                    zoom = 18;
                    const toGlobal = ymaps.util.bounds.toGlobalPixelBounds(coords, zoom);
                    const mapToGlobal = toGlobal.map((n) => [
                        n[0] - this.getLeftPadding() / 2,
                        n[1] + this.getBottomPadding() / 2,
                    ]);
                    const bounds = ymaps.util.bounds.fromGlobalPixelBounds(mapToGlobal, zoom);
                    center = ymaps.util.bounds.getCenter(bounds);
                }
                this.map.setCenter(center, zoom, { duration: 300 });
                break;
            }
            default:
                break;
        }
    }

    /**
     * Создать маркер для объекта карты
     */
    createMarker(mapObj) {
        if (!mapObj.coords.length) {
            return;
        }
        const placemarkOpts = generatePlacemarkPropsByCategory(mapObj.category, mapObj.type);
        return {
            type: 'Feature',
            id: mapObj.id,
            geometry: {
                type: 'Point',
                coordinates: [mapObj.coords[0][0].latitude, mapObj.coords[0][0].longitude],
            },
            properties: {
                hasBaloon: false,
                hintContent: LanguageService.getItemBySelectLanguage(
                    mapObj.title,
                    this.props.language.languages,
                ),
                coords: [mapObj.coords[0][0].latitude, mapObj.coords[0][0].longitude],
                parentCategoryId:
                    mapObj.category && (mapObj.category.parentId || mapObj.category.id),
                ...placemarkOpts.properties,
            },
            options: {
                iconLayout: ymaps.templateLayoutFactory.createClass(
                    this.getMarkerTemplate({ mapObj: mapObj, isActive: false }),
                ),
                iconImageSize: [36, 36],
                iconImageOffset: [-18, -18],
                // Определим интерактивную область над картинкой.
                iconShape: {
                    type: 'Circle',
                    coordinates: [0, 0],
                    radius: 18,
                },
                hideIconOnBalloonOpen: false,
                ...placemarkOpts.options,
            },
        };
    }

    /**
     * Создать линию для объекта карты
     */
    createLine(mapObj) {
        const DEFAULT_WEIGHT = 3;
        return {
            type: 'Feature',
            id: mapObj.id,
            geometry: {
                type: 'LineString',
                coordinates: mapObj.coords[0]
                    .map((coord) =>
                        coord.latitude && coord.longitude
                            ? [coord.latitude, coord.longitude]
                            : null,
                    )
                    .filter((el) => !!el),
            },
            properties: {
                hasBaloon: false,
                hintContent: LanguageService.getItemBySelectLanguage(
                    mapObj.title,
                    this.props.language.languages,
                ),
                coords: mapObj.coords[0]
                    .map((coord) =>
                        coord.latitude && coord.longitude
                            ? [coord.latitude, coord.longitude]
                            : null,
                    )
                    .filter((el) => !!el),
                //"iconContent": this.getMarkerTemplate(mapObj)
            },
            options: {
                fillColor: mapObj.color ? mapObj.color : mapObj.category.color || '#00FF00',
                strokeWidth: mapObj.weight ? mapObj.weight.value : DEFAULT_WEIGHT,
                interactivityModel: 'default#transparent',
                strokeColor: mapObj.color ? mapObj.color : mapObj.category.color || '#00FF00',
                fillOpacity: 0.5,
            },
        };
    }

    /**
     * Создать маркер из линии для объекта карты
     */
    createMarkerFromLine(mapObj, line) {
        this._line = line;
        const coords = ymaps.util.bounds.getCenter(
            ymaps.util.bounds.fromPoints(
                mapObj.coords[0]
                    .map((coord) =>
                        coord.latitude && coord.longitude
                            ? [coord.latitude, coord.longitude]
                            : null,
                    )
                    .filter((el) => !!el),
            ),
        );
        return this.createMarker({
            ...mapObj,
            coords: [
                [
                    {
                        latitude: coords[0],
                        longitude: coords[1],
                    },
                ],
            ],
        });
    }

    /**
     * Создать полигон для объекта карты
     */
    createPolygon(mapObj) {
        const DEFAULT_WEIGHT = 3;

        return {
            type: 'Feature',
            id: mapObj.id,
            geometry: {
                type: 'Polygon',
                coordinates: [
                    mapObj.coords[0]
                        .map((coord) =>
                            coord.latitude && coord.longitude
                                ? [coord.latitude, coord.longitude]
                                : null,
                        )
                        .filter((el) => !!el),
                ],
            },
            properties: {
                hasBaloon: false,
                hintContent: LanguageService.getItemBySelectLanguage(
                    mapObj.title,
                    this.props.language.languages,
                ),
                coords: [
                    mapObj.coords[0]
                        .map((coord) =>
                            coord.latitude && coord.longitude
                                ? [coord.latitude, coord.longitude]
                                : null,
                        )
                        .filter((el) => !!el),
                ],
                //"iconContent": this.getMarkerTemplate(mapObj)
            },
            options: {
                fillColor: mapObj.color ? mapObj.color : mapObj.category.color || '#00FF00',
                strokeWidth: mapObj.weight ? mapObj.weight.value : DEFAULT_WEIGHT,
                interactivityModel: 'default#transparent',
                strokeColor: mapObj.color ? mapObj.color : mapObj.category.color || '#00FF00',
                fillOpacity: 0.5,
            },
        };
    }

    /**
     * Создать маркер из полигона для объекта карты
     */
    createMarkerFromPolygon(mapObj, polygon) {
        this._polygon = polygon;
        const coords = ymaps.util.bounds.getCenter(
            ymaps.util.bounds.fromPoints(
                mapObj.coords[0]
                    .map((coord) =>
                        coord.latitude && coord.longitude
                            ? [coord.latitude, coord.longitude]
                            : null,
                    )
                    .filter((el) => !!el),
            ),
        );
        return this.createMarker({
            ...mapObj,
            coords: [
                [
                    {
                        latitude: coords[0],
                        longitude: coords[1],
                    },
                ],
            ],
        });
    }

    /**
     * Показать маркеры из массива объектов
     */
    showMarkers(mapObjList) {
        this.markerLayer.clearLayers();
        mapObjList.map((item) => item.marker.addTo(this.markerLayer));
        let svg = document.querySelectorAll('img.svg-to-inject');
        SVGInjector(svg);
    }

    /**
     * Свернуть развернуть налево
     */
    toggleLeftView = () => {
        if (this.state.leftView) {
            MapService.INIT_START_LEFT_VIEW = false;
        }
        this.setState({ leftView: !this.state.leftView });
    };

    /**
     * Свайпим мобильный попап
     * @param _event
     */
    // eslint-disable-next-line no-unused-vars
    swipeMobilePopup() {
        const time = 500;
        $('.marker-popup__wrapper-mobile, .marker-popup-nn__wrapper-mobile').css(
            'transform',
            'translateY(100%)',
        );
        window.setTimeout(() => {
            this.unSelectedObject();
            this.unSelectedMunicipalAreaContact();
            $('.marker-popup__wrapper-mobile, .marker-popup-nn__wrapper-mobile').css(
                'transform',
                'translateY(0px)',
            );
        }, time);
    }

    /**
     * Обновляем поисковую строку
     */
    updateSearchString(stateOnly = false) {
        const minLength = 3;
        if (this.state.searchString.length > 0 && this.state.searchString.length < minLength) {
            return;
        }
        if (!stateOnly) {
            this.clearAllObjectOnMap();
        }
        if (!this.state.searchString) {
            if (!stateOnly) {
                const selected = Object.keys(this.state.categoriesShowState).filter(
                    (key) => this.state.categoriesShowState[key],
                );
                this.showSelectedObjectsInCategoryOnMap(selected);
                // const markersToAdd = this.state.mapObjectsList.filter(mapObj => mapObj.marker && mapObj.allowByFilter);
                // this.markerLayerYandex.add(markersToAdd);
            }
            return this.setState({
                selectedObject: null,
                searchItems: [],
                municipalAreas: [],
                searchTotalCount: 0,
                searchPageNo: 0,
            });
        }
        this.hideAllObjectsByMap();
        this.updateSearchItems(this.state.searchString);
    }

    /**
     * Показать все объекты на карте
     */
    showAllObjectByMap = () => {
        let categoriesShowState = this.state.categoriesShowState;
        const categoryLayers = this.state.availableWMSLayers.filter(
            (n) => n.type === LAYER_TYPE.CATEGORY,
        );
        for (const id in categoriesShowState) {
            categoriesShowState[id] = true;
        }
        if (categoryLayers.length) {
            categoryLayers.forEach((foundLayer) => {
                categoriesShowState[foundLayer.item.id] = false;
                for (const id of foundLayer.compile) {
                    categoriesShowState[id] = false;
                }
            });
        }
        this.setState({ categoriesShowState: categoriesShowState });
        //this.changeCategoryFilter(Object.entries(categoriesShowState).filter(n => n[1]).map(n => ({ id: n[0] })))
    };

    /**
     * Скрыть все объекты на карте
     */
    hideAllObjectsByMap(checkShow = false) {
        const markersToDelete = this.state.mapObjectsList.filter((mapObj) => {
            return mapObj.marker && (!checkShow || !mapObj.show);
        });
        this.markerLayerYandex.remove(markersToDelete.filter(Boolean));
        this.lineLayerYandex.remove(markersToDelete.map((n) => n.item.id).filter(Boolean));
        this.polygonLayerYandex.remove(markersToDelete.map((n) => n.item.id).filter(Boolean));
    }

    showSelectedObjectsInCategoryOnMap(categoryId, checkShow = false) {
        const markersToAdd = this.state.mapObjectsList.filter((mapObj) => {
            return (
                categoryId.includes(mapObj.item.category.id) &&
                mapObj.marker &&
                (!checkShow || !mapObj.show) &&
                mapObj.allowByFilter
            );
        });
        this.markerLayerYandex.add(markersToAdd);
    }

    hideSelectedObjectsInCategoryOnMap(categoryId, checkShow = false) {
        const markersToDelete = this.state.mapObjectsList.filter((mapObj) => {
            return (
                categoryId.includes(mapObj.item.category.id) &&
                mapObj.marker &&
                (!checkShow || !mapObj.show)
            );
        });
        this.markerLayerYandex.remove(markersToDelete);
        this.lineLayerYandex.remove(markersToDelete.map((n) => n.item.id).filter(Boolean));
        this.polygonLayerYandex.remove(markersToDelete.map((n) => n.item.id).filter(Boolean));
    }

    /**
     * Бахаем поиск
     * @param {*} searchString
     * @param {*} pageNo
     */
    updateSearchItems(searchString) {
        this.promiseWithLoading(
            objectActions.list({
                pageNo: 0,
                pageSize: this.state.searchPageSize,
                searchString: searchString,
                layer:
                    !Array.isArray(this.state.subCategoriesFilters.layer) ||
                    this.state.subCategoriesFilters.layer.length === 0
                        ? 'clear'
                        : this.state.subCategoriesFilters.layer,
                language: LanguageService.getSelectLanguage()
                    ? LanguageService.getSelectLanguage().value
                    : this.props.language.languages.filter((el) => !!el.default)[0].value,
                excludeTypes: this.state.subCategoriesFilters.excludeTypes,
                distinct: true,
                filterBlankCoords: true,
            }),
        ).then((res) => {
            let array = [];
            res.items.forEach((item) => {
                array = this.createMapObject(item, array, true);
            });

            // let municipalAreas = [...res[1].items];

            this.setState(
                {
                    selectedObject: null,
                    searchItems: array,
                    //municipalAreas: municipalAreas,
                    searchTotalCount: res.totalCount, // + res[1].totalCount,
                    searchPageNo: 0,
                },
                () => this.showAllSearchObjects(),
            );
        });
    }

    /**
     * Загрузить следующую страницу поиска
     */
    goToNextPageSearch = () => {
        this.promiseWithLoading(
            objectActions.list({
                pageNo: this.state.searchPageNo + 1,
                pageSize: this.state.searchPageSize,
                searchString: this.state.searchString,
                layer:
                    !Array.isArray(this.state.subCategoriesFilters.layer) ||
                    this.state.subCategoriesFilters.layer.length === 0
                        ? 'clear'
                        : this.state.subCategoriesFilters.layer,
                language: LanguageService.getSelectLanguage()
                    ? LanguageService.getSelectLanguage().value
                    : this.props.language.languages.filter((el) => !!el.default)[0].value,
            }),
        ).then((res) => {
            if (!res.items.length) {
                return;
            }
            let array = [];
            res.items.forEach((item) => {
                array = this.createMapObject(item, array, true);
            });
            this.setState(
                {
                    searchItems: this.state.searchItems.concat(array),
                    searchTotalCount: res.totalCount,
                    searchPageNo: this.state.searchPageNo + 1,
                },
                () => this.showAllSearchObjects(),
            );
        });
    };

    /**
     * Отобразить на карте все найденые объекты
     */
    showAllSearchObjects() {
        const markersToAdd = this.state.searchItems.filter(
            (mapObj) => mapObj.marker && !mapObj.show,
        );
        this.markerLayerYandex.add(markersToAdd);

        let searchItems = this.state.searchItems;
        searchItems.forEach((item) => {
            item.show = true;
        });
        this.setState({
            searchItems: searchItems,
        });
    }

    /**
     * Установить выбраный элемент
     * @param {*} item
     */
    setSelectedItem(item) {
        let searchItems = this.state.searchItems;
        searchItems.forEach((el) => {
            el.selected = el.item.id === item.item.id;
        });
        this.setState({
            searchItems: searchItems,
        });
    }

    /**
     * Клик по элементу в результатах поиска
     * @param {*} item
     */
    clickOnSearchElement = (item) => {
        this.setSelectedItem(item);
        this.clickOnMapObject(this.state.searchItems, item, true);
    };

    setSharedLink(additionalPath) {
        const hashParts = `${window.location.href.replace(
            /\/map.*/,
            '/map',
        )}/${additionalPath}`.split('#');
        this.setState({
            sharedLink: `${window.location.origin}?hash=${encodeURIComponent('/#' + hashParts[1])}`,
        });
    }

    /**
     * Поделиться картой
     */
    shared = () => {
        if (!this.state.selectedObject) {
            this.promiseWithLoading(
                mapActions.sharedMap({
                    zoom: this.map.getZoom(),
                    lat: this.map.getCenter()[0],
                    lng: this.map.getCenter()[1],
                    categories: Object.entries(this.state.categoriesShowState)
                        .filter((n) => !!n[1])
                        .map((n) => n[0]), //this.state.selectedCategories,
                    region: !!this.regionOn,
                    selectLayer: this.state.availableWMSLayers
                        .filter((el) => !!el.on)
                        .map((item) => item.item.id),
                    selectBaseLayer: this.availableLayers.filter((el) => !!el.on)[0].value,
                }),
            ).then((res) => {
                const additionalParams = this.state.availableWMSLayers
                    .filter((el) => !!el.on)
                    .some((item) => item.type === 'support')
                    ? '?support=true'
                    : '';
                this.setSharedLink(`${res}${additionalParams}`);
            });
        } else {
            if (this.state.selectedObject.item.layer) {
                this.setSharedLink(
                    `${this.state.selectedObject.item.id}?card=true&layer=${this.state.selectedObject.item.layer}`,
                );
            } else if (
                this.state.availableWMSLayers
                    .filter((el) => !!el.on)
                    .some((item) => item.type === 'support')
            ) {
                this.setSharedLink(`${this.state.selectedObject.item.id}?card=true&support=true`);
            } else {
                this.setSharedLink(`${this.state.selectedObject.item.id}?card=true`);
            }
        }
    };

    /**
     * Получить и отрисовать объект карты
     */
    renderCard(saveId) {
        this.promiseWithLoading(mapActions.getItem(saveId)).then((res) => {
            let array = [];
            array = this.createMapObject(res, array);
            this.clickOnMapObject(array, array[0]);
        });
    }

    /**
     * Получить и отрисовать сохранённые параметры
     */
    renderSaveParams(saveId, filteredCategories) {
        this.promiseWithLoading(mapActions.getSharedMap(saveId)).then((res) => {
            this.map.setCenter([res.lat, res.lng], res.zoom);
            this.getGeoJsonData(!res.region);
            this.selectedLayer(res.selectBaseLayer);
            this.setState({
                filterCategories: filteredCategories.map((item) =>
                    Object.assign(item, {
                        isSelected: res.categories.includes(item.id),
                        child: item.child.map((n) =>
                            Object.assign(n, { isSelected: res.categories.includes(n.id) }),
                        ),
                    }),
                ),
                categoriesShowState: this.collectCategoryChildren(filteredCategories).reduce(
                    (acc, item) => {
                        acc[item.id] = res.categories.includes(item.id);
                        return acc;
                    },
                    {},
                ),
            });
            // this.changeCategoryFilter(
            //     res.categories.map(item => ({
            //         id: item
            //     }))
            // );
            this.setState(
                {
                    selectLayer: res.selectLayer,
                },
                () => this.updateSelectLayer(),
            );
        });
    }

    /**
     * Уведомить об успешном копировании ссылки
     */
    showSuccessCopy() {
        toast.success(
            LanguageService.getItemBySelectLanguage(
                LanguageService.LANGUAGES_ITEMS.LINK_SUCCESS_MESSAGE,
            ),
        );
        this.setState({
            sharedLink: null,
        });
    }

    /**
     * Открыть контекстное меню на мобилке
     */
    openContextMenuMobile = () => {
        this.setState(
            {
                showMobileContextMenu: !this.state.showMobileContextMenu,
            },
            () =>
                UtilService.handlerOutsideClick(
                    [this.contextMenuWrap],
                    () => this.closeContextMenuMobile(),
                    false,
                ),
        );
    };

    /**
     * Закрыть контекстное меню на мобилке
     */
    closeContextMenuMobile = () => {
        if (this.state.showMobileContextMenu) {
            this.setState({
                showMobileContextMenu: false,
            });
        }
    };

    /**
     * Закрыть модалку с подробной информацией по карточке
     */
    closeFullInfoMarkerMobile = () => {
        if (!this.widthMD()) {
            this.props.mapActions.toggleShowFullInfoMarkerMobile(
                !this.props.map.showFullInfoMarkerMobile,
            );
        }
        this.unSelectedObject();
        this.unSelectedMunicipalAreaContact();
    };

    /**
     * Обработчик события клика на кнопку "Показать все"
     */
    handlerClickShowAll = () => {
        this.setState(
            {
                isSelectedCategoryElements: {
                    value: true,
                    timestamp: Date.now(),
                },
            },
            () => this.showAllObjectByMap(),
        );
    };

    /**
     * Обработчик события клика на кнопку "Скрыть все"
     */
    handlerClickHideAll = () => {
        this.setState(
            {
                isSelectedCategoryElements: {
                    value: false,
                    timestamp: Date.now(),
                },
            },
            () => this.hideAllObjectsByMap(),
        );
    };

    /**
     * Развыбрать выбраный объект
     */
    clearSelectedObject = () => {
        this.setState({
            selectedObject: null,
        });
    };

    /**
     * Обновить поисковую строку в стейте
     * @param {*} searchString
     */
    updateSearchStringInState = (
        searchString,
        toggleMobileHideSearch = false,
        stateOnly = false,
    ) => {
        this.updateState(searchString, 'searchString', () => {
            this.updateSearchString(stateOnly);
            if (toggleMobileHideSearch) {
                this.props.mapActions.toggleMobileHideSearch(!this.props.map.mobileHideSearch);
            }
        });
    };

    render() {
        let t = template[globalConfig.templateFolder];
        return t ? t(this) : template.defaultTemplate(this);
    }
}

function mapStateToProps(state) {
    return {
        global: state.global,
        categories: state.categories.categories,
        objects: state.mapObjectsList,
        map: state.map,
        language: state.language,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        categoriesActions: bindActionCreators(categoriesActions, dispatch),
        languageActions: bindActionCreators(languageActions, dispatch),
        mapActions: bindActionCreators(mapActions, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(MapPage);
