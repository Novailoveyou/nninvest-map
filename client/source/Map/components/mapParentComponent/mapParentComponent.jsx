/*global ymaps*/

import React from 'react';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { LanguageService } from '../../../Global/services/languageService';
import { PreloaderService } from '../../../Global/services/preloaderService';
import { markerTemplate } from '../../../Map/templates';
import { globalConfig } from '../../../config/globalConfig';
import * as categoriesActions from '../../actions/categoriesActions';
import * as layersActions from '../../actions/layersActions';
import { AVAILABLE_LAYERS } from '../../enums/layers';
import { MapService } from '../../service/mapService';
import { colors } from './layer.style';
import InvestClusterHintTemplate from 'source/Map/templates/nn/InvestClusterHintTemplate';
import { LAYER_TYPE } from 'source/Map/layerInitializer';
// generatePlacemarkProps
import { generateMRSKBalloonLayout } from '../../../defineLayerWMS';
import { isMobileOnly } from 'react-device-detect';
// import { initDisabledTypes } from "source/Map/templates/municipalAreaCenters";
// import { TYPE_OBJECT } from "source/Map/enums/typeObject";

export class MapParentComponent extends WsReactBaseContainer {
    constructor(props, config = {}) {
        super(props);
        this.config = config;
        this.trueConfig = true;
        this.MAIN_VIEW_CORNER = globalConfig.mapViewCorner;
        if (config.isContainer) {
            this.checkResize();
        }
        if (config.hidePreload && config.isContainer) {
            PreloaderService.hidePreloader();
        }
        this.saveParams = null;
    }

    get regionOn() {
        return (
            !!this.geoJsonLayerYandex &&
            this.geoJsonLayerYandex.objects &&
            !!this.geoJsonLayerYandex.objects.getLength()
        );
    }

    updateSaveParams = (params = {}) => {
        if (!this.map) {
            return;
        }
        if (!this.saveParams) {
            this.saveParams = {};
        }
        if (params.coords) {
            this.saveParams.zoom = this.map.getZoom();
            this.saveParams.lat = this.map.getCenter().lat;
            this.saveParams.lng = this.map.getCenter().lng;
        }
        if (params.baseLayer) {
            this.saveParams.selectBaseLayer = this.availableLayers
                ? this.availableLayers.filter((el) => !!el.on)[0].value
                : null;
        }
        if (params.wmsLayer) {
            this.saveParams.selectLayer = this.state.availableWMSLayers
                ? this.state.availableWMSLayers.filter((el) => !!el.on).map((item) => item.item.id)
                : [];
        }
        if (params.geoJson) {
            this.saveParams.region = !!this.regionOn;
        }
    };

    wmsResetListener = () => {
        let availableWMSLayers = [...this.state.availableWMSLayers];
        this.setState({
            availableWMSLayers: availableWMSLayers.map((n) => ({
                ...n,
                on: false,
            })),
        });
        this.investObjectManager.removeAll();
        this.additionalInvestObjectManager.removeAll();
        availableWMSLayers
            .filter((n) => n.type === LAYER_TYPE.WMS || n.type === LAYER_TYPE.COVERAGE)
            .forEach((n) => {
                this.map.layers.remove(n.compile);
                if (n.support.length) {
                    n.support.forEach((n) => this.map.remove(n));
                }
            });
        setTimeout(() => {
            availableWMSLayers
                .filter((n) => n.type === LAYER_TYPE.INVEST_RUSSIA)
                .forEach((n) => {
                    this.map.geoObjects.remove(n.compile.collection);
                });
        }, 0);
    };

    componentDidMount() {
        super.componentDidMount();
        document.addEventListener('reset-filters', this.wmsResetListener);
        this.mapInit();
        if (!this.config.isMainPage && this.widthMD()) {
            MapService.hoverLayer((hide) => {
                if (this.state.openLayerSelected === !hide) {
                    return;
                }
                this.setState({
                    openLayerSelected: !hide,
                });
            });
            MapService.hoverAllLayer((hide) => {
                if (this.state.openAllLayerSelected === !hide) {
                    return;
                }
                this.setState({
                    openAllLayerSelected: !hide,
                });
            });
            MapService.hoverCoverageLayer((hide) => {
                if (this.state.openCoverageLayerSelected === !hide) {
                    return;
                }
                this.setState({
                    openCoverageLayerSelected: !hide,
                });
            });
        }
    }

    componentWillUnmount() {
        if (this.wmsResetListener)
            document.removeEventListener('reset-filters', this.wmsResetListener);
    }

    UNSAFE_componentWillMount() {
        if (this.config.isContainer) {
            return this.checkConfig();
        }
    }

    /**
     * Выбрать язык
     * @param {} lang
     */
    selectLanguage = (lang) => {
        LanguageService.setSelectLanguage(lang);
        this.unSelectAllWMSLayers();
        this.forceUpdate();
    };

    /**
     * Проверяем переданые конфигурации
     */
    checkConfig() {
        if (this.config.isAuth) {
            this.checkAuth();
        }
        return this.trueConfig;
    }

    /**
     * Инициализация карты
     */

    mapInit(saveParams) {
        // let checkParams = !!saveParams;
        this.map = null;
        this.geoJsonLayer = null;
        this.geoJsonData = null;
        this.availableLayers = this.copyObject(AVAILABLE_LAYERS);
        this.MAX_ZOOM = !this.config.isMainPage ? 20 : 18;
        this.markerLayer = null;
        this.polygonLayer = null;
        this.lineLayer = null;

        this.markerLayerYandex = null;
        this.lineLayerYandex = null;
        this.polygonLayerYandex = null;
        this.geoJsonLayerYandex = null;
        this.investObjectManager = null;

        this.map = new ymaps.Map(
            document.getElementById('invest-map'),
            { center: [37.622504, 55.753215], zoom: 10, controls: [] },
            {
                maxZoom: this.MAX_ZOOM,
                minZoom: 4,
                maxAnimationZoomDifference: 15,
                balloonPanelMaxMapArea: isMobileOnly ? Infinity : 0,
                balloonZIndex: 100000,
            },
        );
        this.map.setBounds = (e, t = {}) =>
            ymaps.Map.prototype.setBounds.call(this.map, e, { duration: 500, ...t });
        this.isEditable = !this.config.isMainPage;
        this.isMobile = window.innerWidth <= 990;
        this.mobileArea = {
            bottom: 0,
            left: 0,
            width: '100%',
            height: 0,
        };
        this.desktopArea = {
            top: 0,
            left: 0,
            width: 360,
            height: '100%',
        };
        if (!this.isEditable) {
            this.marginAccessor = this.map.margin.addArea(
                !this.isMobile ? this.desktopArea : this.mobileArea,
            );
            window.addEventListener('resize', () => {
                if (this.marginAccessor) {
                    if (this.isMobile && window.innerWidth > 990) {
                        this.isMobile = false;
                        this.marginAccessor.remove();
                        this.marginAccessor = this.map.margin.addArea(
                            !this.isMobile ? this.desktopArea : this.mobileArea,
                        );
                    } else if (!this.isMobile && window.innerWidth <= 990) {
                        this.isMobile = true;
                        this.marginAccessor.remove();
                        this.marginAccessor = this.map.margin.addArea(
                            !this.isMobile ? this.desktopArea : this.mobileArea,
                        );
                    }
                }
            });
        }
        if (this.isEditable) {
            this.getGeoJsonData(this.isEditable);
        } else {
            let query = new URLSearchParams(this.props.location.search);
            const isCard = query.get('card');
            this.getGeoJsonData(!!this.props.match.params.saveId && !isCard);
        }

        if (saveParams) {
            if (saveParams.lat && saveParams.lng && saveParams.zoom) {
                this.map.setView([saveParams.lat, saveParams.lng], saveParams.zoom);
            }
            this.layersInit(saveParams.selectBaseLayer, saveParams.selectLayer);
        } else {
            this.layersInit();
            this.mapCentered();
        }
    }

    /**
     * Инициализируем все необходимые слои
     */
    layersInit(baseLayer = null, selectWMSLayerIds = []) {
        // TODO razobrat'sya
        // Маркеры в mapPage
        // Полигоны для областей
        this.geoJsonLayerYandex = new ymaps.ObjectManager();
        // Линии
        this.lineLayerYandex = new ymaps.ObjectManager();
        // Полигоны
        this.polygonLayerYandex = new ymaps.ObjectManager();
        // Объекты для админки
        this.editObjectCollectionYandex = new ymaps.GeoObjectCollection({});
        // Объекты с инвесткарты
        const defaultObjectManagerOptions = {
            clusterize: true,
            clusterIconColor: '#71bbe9',
            gridSize: 128,
            //clusterMargin: 10000,
            minClusterSize: 2,
            geoObjectHideIconOnBalloonOpen: false,
            clusterHideIconOnBalloonOpen: false,
            balloonOffset: [0, -20, 0, 0],
            geoObjectBalloonMinWidth: 360,
            geoObjectBalloonMaxHeight: Infinity,
            clusterBalloonMaxHeight: Infinity,
            panelMaxMapArea: Infinity,
            clusterBalloonMinWidth: 420,
            hintCloseTimeout: 0,
            hintOpenTimeout: 200,
            clusterHasHint: true,
            clusterIconLayout: 'default#pieChart',
            clusterIconPieChartRadius: (v) =>
                25 + ~~Math.log(v.reduce((a, b) => a + b.weight, 0) / 10),
            clusterIconPieChartCoreRadius: (v) =>
                25 + ~~Math.log(v.reduce((a, b) => a + b.weight, 0) / 10) - 8,
            clusterIconContentLayout: ymaps.templateLayoutFactory.createClass(
                '<span class="main-page__cluster-text">{{ properties.iconContent }}</span>',
            ),
        };
        this.investObjectManager = new ymaps.ObjectManager(defaultObjectManagerOptions);
        // Манагер для хранения наших объектов МРСК, которые подгружаются после клика на подстанцию
        this.additionalInvestObjectManager = new ymaps.ObjectManager(defaultObjectManagerOptions);
        const investManagers = [this.investObjectManager, this.additionalInvestObjectManager];

        this.map.geoObjects.add(this.lineLayerYandex);
        this.map.geoObjects.add(this.polygonLayerYandex);
        this.map.geoObjects.add(this.geoJsonLayerYandex);
        this.map.geoObjects.add(this.editObjectCollectionYandex);
        this.map.geoObjects.add(this.investObjectManager);
        this.map.geoObjects.add(this.additionalInvestObjectManager);

        this.investObjectManager.objects.events.add('mouseenter', (event) => {
            const id = event.get('objectId');
            if (!id) return;
            const item = this.investObjectManager.objects.getById(id);
            if (!item) return;
            if (item.properties && ['ps'].includes(item.properties.type)) {
                if (!item.properties.polygon) return;
                this.map.geoObjects.add(item.properties.polygon);
            }
        });
        this.investObjectManager.objects.events.add('mouseleave', (event) => {
            const id = event.get('objectId');
            if (!id) return;
            const item = this.investObjectManager.objects.getById(id);
            if (!item) return;
            if (item.properties && ['ps'].includes(item.properties.type)) {
                if (!item.properties.polygon) return;
                this.map.geoObjects.remove(item.properties.polygon);
            }
        });

        investManagers.forEach((investObjectManager) => {
            investObjectManager.clusters.options.set({
                hintContentLayout: ymaps.templateLayoutFactory.createClass('Группа объектов'),
            });

            investObjectManager.clusters.events.add('mouseenter', (event) => {
                const id = event.get('objectId');
                if (!id) return;
                const item = investObjectManager.clusters.getById(id);
                if (!item) return;
                investObjectManager.clusters.setClusterOptions(id, {
                    hintLayout: ymaps.templateLayoutFactory.createClass(
                        InvestClusterHintTemplate(item.properties.geoObjects),
                        {
                            getShape: function () {
                                var el = this.getElement(),
                                    result = null;
                                if (el) {
                                    var firstChild = el.firstChild;
                                    result = new ymaps.shape.Rectangle(
                                        new ymaps.geometry.pixel.Rectangle([
                                            [0, 0],
                                            [firstChild.offsetWidth, firstChild.offsetHeight],
                                        ]),
                                    );
                                }
                                return result;
                            },
                        },
                    ),
                });
            });

            investObjectManager.objects.events.add('balloonopen', (event) => {
                const id = event.get('objectId');
                if (!id) return;
                const item = investObjectManager.objects.getById(id);
                if (!item) return;
                if (item.properties && ['ps', 'tp', 'rp'].includes(item.properties.type)) {
                    const MRSKLayer = this.state.availableWMSLayers.find(
                        (layer) => layer.type === LAYER_TYPE.MRSK,
                    );
                    if (!MRSKLayer) return;
                    MRSKLayer.compile.getObjectData(item.id).then((response) => {
                        //MRSKLayer.compile.tpCollection.add({
                        this.additionalInvestObjectManager.add({
                            type: 'FeatureCollection',
                            features: response.consumers,
                        });
                        response.category = item.properties.category;
                        item.properties = {
                            ...item.properties,
                            ...generateMRSKBalloonLayout(response),
                        };
                        if (!investObjectManager.objects.balloon.isOpen(item.id)) return;
                        investObjectManager.objects.balloon.setData(
                            investObjectManager.objects.balloon.getData(),
                        );
                    });
                }
            });

            investObjectManager.clusters.events.add('balloonopen', (event) => {
                const id = event.get('objectId');
                if (!id) return;
                const cluster = investObjectManager.clusters.getById(id);
                const objectsCollection = cluster.properties.geoObjects.filter(
                    (item) => item.properties && ['ps', 'tp', 'rp'].includes(item.properties.type),
                );
                if (!objectsCollection.length) return;
                const MRSKLayer = this.state.availableWMSLayers.find(
                    (layer) => layer.type === LAYER_TYPE.MRSK,
                );
                if (!MRSKLayer) return;
                objectsCollection.forEach((item) => {
                    MRSKLayer.compile.getObjectData(item.id).then((response) => {
                        this.additionalInvestObjectManager.add({
                            type: 'FeatureCollection',
                            features: response.consumers,
                        });
                        response.category = item.properties.category;
                        item.properties = {
                            ...item.properties,
                            ...generateMRSKBalloonLayout(response),
                        };
                        if (!investObjectManager.clusters.balloon.isOpen(item.id)) return;
                        investObjectManager.clusters.balloon.setData(
                            investObjectManager.clusters.balloon.getData(),
                        );
                    });
                });
            });
        });

        this.layerCategoryCache = {};

        this.map.layers.removeAll();
        let index = baseLayer ? this.availableLayers.findIndex((el) => el.value === baseLayer) : 0;
        this.selectedLayer(this.availableLayers[index].value);
        this.getWMSLayers(selectWMSLayerIds);

        this.geoJsonLayerYandex.objects.events.add('mouseenter', (e) => {
            const objectId = e.get('objectId');
            this.geoJsonLayerYandex.objects.setObjectOptions(objectId, {
                strokeWidth: 3,
            });
        });
        this.geoJsonLayerYandex.objects.events.add('mouseleave', (e) => {
            const objectId = e.get('objectId');
            if (
                !this.state.selectedMunicipalArea ||
                this.state.selectedMunicipalArea._id !== objectId
            ) {
                this.geoJsonLayerYandex.objects.setObjectOptions(objectId, {
                    strokeWidth: 1,
                });
            }
        });
        // eslint-disable-next-line no-unused-vars
        this.geoJsonLayerYandex.objects.events.add('click', () => {
            if (this.config.isMainPage && !this.widthMD()) {
                this.unSelectedObject();
            }
        });

        // eslint-disable-next-line no-unused-vars
        this.map.events.add('click', () => {
            if (this.config.isMainPage && !this.widthMD()) this.unSelectedObject();
        });
    }

    /**
     * Получить список WMS слоёв
     */
    getWMSLayers(selectWMSLayerIds = []) {
        const chooseLayerGroup = (url) => {
            if (['resource=9', 'resource=59'].some((n) => url.includes(n)))
                return LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE;
            if (['resource=41', 'resource=61'].some((n) => url.includes(n)))
                return LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE;
            return undefined;
        };

        return layersActions.list().then((res) => {
            this.setState(
                {
                    availableWMSLayers: [
                        ...(this.state.availableWMSLayers || []),
                        ...res.items
                            .filter((layer) =>
                                [
                                    'resource=9',
                                    'resource=59',
                                    'resource=65',
                                    'PKK6/CadastreObjects/MapServer/export',
                                    'resource=63',
                                    'resource=41',
                                    'resource=61',
                                    'mts',
                                    'tele2',
                                    'beeline',
                                    'megafon',
                                    'rt-static',
                                ].some((n) => layer.url.includes(n)),
                            )
                            .map((item) => {
                                const current = Object.entries(colors).find((color) =>
                                    item.url.includes(color[0]),
                                );
                                let icon = null;
                                if (current) icon = current[1][0].icon;

                                let layer = null;
                                let support = [];
                                let url = item.url
                                    .replace('{x}', '%x')
                                    .replace('{y}', '%y')
                                    .replace('{z}', '%z');

                                if (url.includes('https://invest-nn.nextgis.com/api/component')) {
                                    url = url
                                        .replace(
                                            'https://invest-nn.nextgis.com',
                                            window.location.origin,
                                        )
                                        .replace('render/image', 'render/tile');
                                    if (
                                        !url.includes('%x') &&
                                        !url.includes('%y') &&
                                        !url.includes('%z')
                                    ) {
                                        url = url + '&x=%x&y=%y&z=%z';
                                    }
                                }
                                if (
                                    url.includes(
                                        'https://pkk.rosreestr.ru/arcgis/rest/services/PKK6/CadastreObjects/MapServer/export',
                                    )
                                ) {
                                    const currentopts = {
                                        layers: 'show:30,27,24,23,22',
                                        format: 'PNG32',
                                        size: 1024,
                                        minZoom: 15,
                                        transparent: true,
                                        crs: 'EPSG:3857',
                                    };
                                    layer = ymaps.LayerWMS(
                                        url.replace(
                                            'https://pkk.rosreestr.ru',
                                            window.location.origin,
                                        ),
                                        currentopts,
                                    );
                                } else {
                                    layer = new ymaps.Layer(url, {
                                        projection: ymaps.projection.sphericalMercator,
                                        tileTransparent: true,
                                        notFoundTile: url,
                                    });
                                }

                                return {
                                    item: item,
                                    compile: layer,
                                    icon: icon,
                                    on: false,
                                    support,
                                    type: ['mts', 'tele2', 'beeline', 'megafon', 'rt-static'].some(
                                        (operator) => item.url.includes(operator),
                                    )
                                        ? LAYER_TYPE.COVERAGE
                                        : LAYER_TYPE.WMS,
                                    group: chooseLayerGroup(url),
                                    isCoverage: [
                                        'mts',
                                        'tele2',
                                        'beeline',
                                        'megafon',
                                        'rt-static',
                                    ].some((operator) => item.url.includes(operator)),
                                };
                            }),
                    ],
                    selectLayer: selectWMSLayerIds,
                },
                () => this.updateSelectLayer(!!selectWMSLayerIds.length),
            );
        });
    }

    /**
     * Если у нас есть сохранённые выбраные слои, выберем их
     */
    updateSelectLayer() {
        // console.log(this.state.selectLayer, this.state.selectLayer.length, this.state.availableWMSLayers, this.state.availableWMSLayers.length)
        if (
            this.state.selectLayer &&
            this.state.selectLayer.length &&
            this.state.availableWMSLayers &&
            this.state.availableWMSLayers.length
        ) {
            let availableWMSLayers = this.state.availableWMSLayers;
            availableWMSLayers = availableWMSLayers.map((item) => {
                if (!this.state.selectLayer.includes(item.item.id)) return item;
                if ([LAYER_TYPE.SUPPORT, LAYER_TYPE.CATEGORY].includes(item.type)) {
                    item.on = true;
                    return item;
                }
                this.selectWMSLayer(item, true);
                item.on = true;
                return item;
            });
            this.setState({
                selectLayer: null,
                availableWMSLayers: availableWMSLayers,
            });
        }
    }

    /**
     * Выбрать слой для отображения
     * @param value
     */

    selectedLayer = (value) => {
        this.availableLayers = this.availableLayers.map((item) => {
            if (item.on) {
                if (item.compile) this.map.layers.remove(item.compile);
                // Удаляем rкопирайт
                if (item.layer.acsessor) item.layer.acsessor.remove();
                // Удаляем доп слой для гибрида
                if (item.compileAddon) this.map.layers.remove(item.compileAddon);
            }

            item.on = false;
            return item;
        });
        let index = this.availableLayers.findIndex((el) => el.value === value);
        this.availableLayers[index].on = true;
        // Добавляем доп слой для гибрида
        if (this.availableLayers[index].layer.urlAddon) {
            this.availableLayers[index].compileAddon = new ymaps.Layer(
                this.availableLayers[index].layer.urlAddon,
            );
            this.map.layers.add(this.availableLayers[index].compileAddon);
        }
        this.availableLayers[index].compile = new ymaps.Layer(
            this.availableLayers[index].layer.url,
        );
        this.map.layers.add(this.availableLayers[index].compile);
        this.availableLayers[index].layer.acsessor = this.map.copyrights.add(
            this.availableLayers[index].layer.params.attribution,
        );

        this.setState(
            {
                openLayerSelected: false,
                openAllLayerSelected: false,
            },
            () => {
                this.updateSaveParams({ baseLayer: true });
            },
        );
    };

    /**
     * Метод выбора слоя WMS
     * @param {*} layer
     */
    selectWMSLayer = (layer, toggleOnly = false) => {
        const newLayer = Object.assign({}, layer);
        let availableWMSLayers = [...this.state.availableWMSLayers];
        if (!toggleOnly) {
            let index = this.state.availableWMSLayers.findIndex(
                (item) => item.item.id === newLayer.item.id,
            );
            availableWMSLayers[index] = Object.assign(
                {},
                { ...availableWMSLayers[index] },
                { on: !newLayer.on },
            );
        }
        switch (newLayer.type) {
            case LAYER_TYPE.SUPPORT: {
                const event = new CustomEvent('search-by-subcategories', {
                    detail: {
                        isInvestSupport: !newLayer.on,
                    },
                });
                document.dispatchEvent(event);
                break;
            }
            case LAYER_TYPE.LINEAR: {
                const event = new CustomEvent('search-by-subcategories', {
                    detail: {
                        layer: {
                            value: [newLayer.item.id],
                            type: !newLayer.on ? 'on' : 'off',
                        },
                    },
                });
                document.dispatchEvent(event);
                break;
            }
            case LAYER_TYPE.INVEST_RUSSIA: {
                if (newLayer.on) {
                    setTimeout(() => {
                        this.map.geoObjects.remove(newLayer.compile.collection);
                    }, 0);
                } else {
                    this.map.geoObjects.add(newLayer.compile.collection);
                    newLayer.compile.activate();
                }
                break;
            }
            case LAYER_TYPE.INVEST_OBJECT: {
                if (newLayer.on) {
                    this.investObjectManager.remove(newLayer.compile.collection.map((n) => n.id));
                } else {
                    newLayer.compile.activate().then(() => {
                        this.investObjectManager.add({
                            type: 'FeatureCollection',
                            features: newLayer.compile.collection,
                        });
                    });
                }
                break;
            }
            case LAYER_TYPE.MRSK: {
                if (newLayer.on) {
                    this.investObjectManager.remove(newLayer.compile.collection.map((n) => n.id));
                    this.additionalInvestObjectManager.removeAll();
                } else {
                    newLayer.compile.activate().then((response) => {
                        this.investObjectManager.add({
                            type: 'FeatureCollection',
                            features: response,
                        });
                        this.additionalInvestObjectManager.add({
                            type: 'FeatureCollection',
                            features: newLayer.compile.tpCollection,
                        });
                    });
                }
                break;
            }
            case LAYER_TYPE.CATEGORY: {
                const event = new CustomEvent('toggle-filter-category-outside', {
                    detail: {
                        id: newLayer.item.id,
                        isSelected: newLayer.on,
                        child: [],
                    },
                });
                document.dispatchEvent(event);
                if (newLayer.on) {
                    if (Array.isArray(this.layerCategoryCache[newLayer.item.id]))
                        this.markerLayerYandex.remove(this.layerCategoryCache[newLayer.item.id]);
                }
                if (!newLayer.on) {
                    if (
                        !Array.isArray(this.layerCategoryCache[newLayer.item.id]) ||
                        this.layerCategoryCache[newLayer.item.id].length === 0
                    ) {
                        categoriesActions
                            .getObjects({ category: newLayer.item.id })
                            .then((response) => {
                                let cacheArray = [];
                                response.forEach((item) => {
                                    this.createMapObject(item, cacheArray);
                                    cacheArray[cacheArray.length - 1].allowByFilter = true;
                                });
                                this.layerCategoryCache[newLayer.item.id] = cacheArray;
                                const currentLayer = this.state.availableWMSLayers.find(
                                    (n) => n.item.id === newLayer.item.id,
                                );
                                if (currentLayer && currentLayer.on)
                                    this.markerLayerYandex.add(
                                        this.layerCategoryCache[newLayer.item.id],
                                    );
                            });
                    } else {
                        this.markerLayerYandex.add(this.layerCategoryCache[newLayer.item.id]);
                    }
                }
                break;
            }
            default: {
                if (newLayer.on) {
                    this.map.layers.remove(newLayer.compile);
                    if (newLayer.support.length) {
                        newLayer.support.forEach((n) => this.map.remove(n));
                    }
                } else {
                    this.map.layers.add(newLayer.compile);
                    if (newLayer.support.length) {
                        newLayer.support.forEach((n) => this.map.add(n));
                    }
                }
                break;
            }
        }
        if (toggleOnly) return;
        this.setState({ availableWMSLayers: availableWMSLayers });
    };

    /**
     * Выключаем все слои
     */
    unSelectAllWMSLayers() {
        let availableWMSLayers = [...this.state.availableWMSLayers];
        availableWMSLayers.forEach((item) => {
            if (item.item.on) {
                this.selectWMSLayer(item);
            }
        });
    }

    /**
     * Добавить данные на слой geoJson
     */
    addGeoJsonLayer() {
        this.geoJsonLayer.addData(this.geoJsonData);
    }

    /**
     * Включить / выключить показ слоя с GeoJson
     */
    toggleGeoJson = () => {
        if (this.geoJsonLayerYandex.objects.getLength() > 0) {
            this.geoJsonLayerYandex.removeAll();
        } else {
            this.geoJsonLayerYandex.add(this.createGeoJsonCollection(this.geoJsonData));
        }

        this.setState(
            {
                openLayerSelected: false,
                openAllLayerSelected: false,
            },
            () => {
                this.updateSaveParams({ geoJson: true });
            },
        );
    };

    createGeoJsonCollection(data) {
        return {
            type: 'FeatureCollection',
            features: data.features.map((item) => ({
                type: 'Feature',
                id: item.id,
                geometry: {
                    type: 'Polygon',
                    coordinates: [item.geometry.coordinates[0][0].map((n) => [n[1], n[0]])],
                },
                properties: {
                    hintContent: item.name,
                },
                options: {
                    strokeWidth: 1,
                    hintCloseTimeout: 0,
                    hintOpenTimeout: 0,
                    fillColor: '#ffffff',
                    interactivityModel: this.isEditable ? 'default#transparent' : undefined,
                    strokeColor: '#0277bd',
                    fillOpacity: 0,
                    openHintOnHover: true,
                    //hintLayout: ymaps.templateLayoutFactory.createClass('<div class="jeojson-popup">{{properties.hintContent}}</div>')
                },
            })),
        };
    }
    /**
     * Получить GeoJson для подсветки районов
     */
    getGeoJsonData(toggle = false) {
        return this.promiseWithLoading(categoriesActions.getGeoJsonData()).then((res) => {
            this.geoJsonData = res;

            if (toggle) {
                this.toggleGeoJson();
            } else {
                this.geoJsonLayerYandex.add(this.createGeoJsonCollection(this.geoJsonData));
            }

            PreloaderService.hidePreloader();
        });
    }

    /**
     * Увеличить карту
     */
    mapZoomIn = () => {
        this.map.setZoom(this.map.getZoom() + 1, { checkZoomRange: true });
    };

    /**
     * Уменьшить карту
     */
    mapZoomOut = () => {
        this.map.setZoom(this.map.getZoom() - 1, { checkZoomRange: true });
    };

    /**
     * Установить карту на весь НО
     */
    mapCentered() {
        const corners = this.MAIN_VIEW_CORNER;
        this.map.setBounds(
            [
                [corners[0].lat, corners[0].lng],
                [corners[1].lat, corners[1].lng],
            ],
            { duration: 300, useMapMargin: true },
        );
        this.updateSaveParams({ coords: true });
    }

    /**
     * Снять выделение со всех слоёв регионов
     */
    clearSelectRegion() {
        this.geoJsonLayer.getLayers().forEach((layer) => {
            layer.setStyle({
                weight: 1,
            });
        });
    }

    /**
     * Получить шаблон для маркера на карте
     * @returns {JSX.Element | string}
     */
    getMarkerTemplate = (mapObj) => {
        let t = markerTemplate[globalConfig.templateFolder];
        return t ? t(mapObj) : markerTemplate.defaultTemplate(mapObj);
    };

    render() {
        return <div></div>;
    }
}
