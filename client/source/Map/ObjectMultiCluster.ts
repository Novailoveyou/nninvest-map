/*global ymaps*/
import { groupBy } from 'lodash';
import { isMobile } from 'react-device-detect';
import { municipalAreaCenters, MunicipalAreaCenterType } from './templates/municipalAreaCenters';
import { LAYER_TYPE } from './layerInitializer';

interface MunicipalAreaType {
    _id: string;
    title: { RUSSIAN: string; ENGLISH: string };
}

interface Feature<T = { id: string; municipalArea: string }> {
    item: T;
    show: boolean;
    marker: any;
}

interface WMSLayerType {
    item: {
        id: string;
        title: string;
        url: string;
        availableLanguages: {
            RUSSIAN: boolean;
            ENGLISH: boolean;
        };
        status?: 'ACTIVE' | 'DISABLED';
        layers?: any[];
        version?: string;
        srs?: null;
    };
    icon: string;
    compile: any;
    on: false;
    type: string;
    group: string;
    isCoverage: boolean;
}

interface MapPageType {
    state: {
        availableWMSLayers: WMSLayerType[];
    };
}

const objectManagerProps = {
    clusterize: true,
    clusterIconColor: '#71bbe9',
    gridSize: 1024,
    // clusterMargin: 10000,
    minClusterSize: 1,
    maxZoom: 16,
    clusterDisableClickZoom: true,
    clusterHasBalloon: false,
    clusterIconContentLayout: ymaps.templateLayoutFactory.createClass(
        '<span class="main-page__cluster-text">{{ properties.iconContent }}</span>',
    ),
};

export const calculateClusterBounds = function (manager: ymaps.ObjectManager, t: null | string) {
    let o = manager.clusters.getById(t),
        i = null;

    if (o.bbox) i = o.bbox;
    else if (o.features) {
        for (let s = o.features, n = [], l = 0, r = s.length; l < r; l++) {
            n.push(s[l].geometry.coordinates);
        }
        i = 0 == n.length ? null : ymaps.util.bounds.fromPoints(n);
    }
    return i;
};

const clickCallback = (map: ymaps.Map, id: string, multiCluster: ObjectMultiCluster) => (e) => {
    const setMapBounds = function (t: null | string) {
        if (multiCluster.mode === 'free') {
            let o = calculateClusterBounds(multiCluster.objectManagersList[id], t);
            if (o) {
                let e = map;
                e.setBounds(o, {
                    preciseZoom: false,
                    useMapMargin: true,
                    checkZoomRange: true,
                    zoomMargin: !isMobile
                        ? [window.innerWidth * 0.05, window.innerHeight * 0.05]
                        : undefined,
                    duration: 500,
                });
            }
        } else {
            let { zoom } = ymaps.util.bounds.getCenterAndZoom(multiCluster.areaCenters[id].bounds, [
                window.innerWidth,
                window.innerHeight,
            ]);
            if (zoom < multiCluster.breakPoint) {
                map.setCenter(multiCluster.areaCenters[id].coords, multiCluster.breakPoint, {
                    useMapMargin: true,
                    duration: 500,
                });
            } else {
                map.setBounds(multiCluster.areaCenters[id].bounds, {
                    useMapMargin: true,
                    duration: 500,
                });
            }
        }
    };
    if (!e.isDefaultPrevented()) {
        let o = map;
        Math.round(o.getZoom()) != o.zoomRange.getCurrent()[1] &&
            (setMapBounds(e.get('objectId')), e.preventDefault());
    }
};

export default class ObjectMultiCluster {
    municipalAreas: MunicipalAreaType[] = [];
    objectManagersList: { [key: string]: ymaps.ObjectManager } = {};
    areaCenters: { [key: string]: MunicipalAreaCenterType } = {};
    investObjectManager: ymaps.ObjectManager | null = null;
    mapPage: MapPageType = {
        state: {
            availableWMSLayers: [],
        },
    };
    mode: 'single' | 'free' = 'single';
    breakPoint = 9;
    // Передаем весь класс mapPage, чтобы не потерять ссылку на слои в стейте.
    constructor(
        municipalAreas: MunicipalAreaType[],
        map: ymaps.Map,
        handler: (e: any) => void,
        investObjectManager: ymaps.ObjectManager,
        mapPage: MapPageType,
    ) {
        this.municipalAreas = municipalAreas;
        this.mapPage = mapPage;
        this.investObjectManager = investObjectManager;
        // Для Всего остального
        municipalAreas
            .filter((n) => !n.title.RUSSIAN.includes('Арзамас'))
            .forEach((n) => {
                this.objectManagersList[n._id] = new ymaps.ObjectManager(objectManagerProps);
                this.objectManagersList[n._id].clusters.events.add(
                    'click',
                    clickCallback(map, n._id, this),
                );
                map.geoObjects.add(this.objectManagersList[n._id]);
                this.objectManagersList[n._id].objects.events.add('click', handler);
                if (municipalAreaCenters[n._id]) {
                    this.areaCenters[n._id] = municipalAreaCenters[n._id];
                }
            });
        // Для Арзамаса. Потому что для Арзамасского округа и мун. округа г. Арзамас один кластер
        const objectManagerForGroup = new ymaps.ObjectManager(objectManagerProps);
        objectManagerForGroup.clusters.events.add(
            'click',
            clickCallback(map, 'a2ddd4a7-d9d2-443d-b54a-5875f509bd35', this),
        );
        municipalAreas
            .filter((n) => n.title.RUSSIAN.includes('Арзамас'))
            .forEach((n) => {
                this.objectManagersList[n._id] = objectManagerForGroup;
                this.areaCenters[n._id] =
                    municipalAreaCenters['a2ddd4a7-d9d2-443d-b54a-5875f509bd35'];
            });
        map.geoObjects.add(objectManagerForGroup);
        objectManagerForGroup.objects.events.add('click', handler);
        map.events.add('boundschange', (event) => {
            const prevZoom = event.get('oldZoom');
            const nextZoom = event.get('newZoom');
            if (!prevZoom || !nextZoom) return;
            if (prevZoom < this.breakPoint && nextZoom >= this.breakPoint) {
                this.mode = 'free';
                this.handleChangeMode(2);
            } else if (prevZoom >= this.breakPoint && nextZoom < this.breakPoint) {
                this.mode = 'single';
                this.handleChangeMode(1);
            }
        });
    }

    handleChangeMode(minClusterSize: number) {
        const collection: Feature[] = [];
        for (let key in this.objectManagersList) {
            if (this.objectManagersList[key]) {
                this.objectManagersList[key].options.set({ minClusterSize });
                collection.push(
                    ...this.objectManagersList[key].objects.getAll().map((item) => {
                        return {
                            marker: item,
                            show: true,
                            item: {
                                id: item.id,
                                municipalArea: key,
                            },
                        };
                    }),
                );
            }
        }
        this.removeAll();
        setTimeout(() => {
            this.add(collection);
        },         300);
    }

    filterByCategoryLayers(features: Feature[]) {
        const activeCategoryLayers = this.mapPage.state.availableWMSLayers
            .filter((n) => n.type === LAYER_TYPE.CATEGORY)
            .map((item) => item.item.id);
        const result = features.reduce(
            (
                accumulator: {
                    categoryLayersFeatures: Feature[];
                    municipalAreaFeatures: Feature[];
                },
                item,
            ) => {
                if (activeCategoryLayers.includes(item.marker.properties.parentCategoryId)) {
                    accumulator.categoryLayersFeatures.push(item);
                } else {
                    accumulator.municipalAreaFeatures.push(item);
                }
                return accumulator;
            },
            { categoryLayersFeatures: [], municipalAreaFeatures: [] },
        );
        const groupped = groupBy(result.municipalAreaFeatures, 'item.municipalArea');

        return {
            groupped,
            categoryLayersFeatures: result.categoryLayersFeatures,
        };
    }

    add(features: Feature[]) {
        const { categoryLayersFeatures, groupped } = this.filterByCategoryLayers(features);
        if (this.investObjectManager) {
            this.investObjectManager.add({
                type: 'FeatureCollection',
                features: categoryLayersFeatures.map((n) => n.marker),
            });
        }

        for (let key in groupped) {
            if (!this.objectManagersList[key]) continue;

            this.objectManagersList[key].add({
                type: 'FeatureCollection',
                features: groupped[key]
                    .map((n) => ({
                        ...n.marker,
                        geometry: {
                            ...n.marker.geometry,
                            coordinates:
                                this.mode === 'free'
                                    ? n.marker.properties.coords
                                    : this.areaCenters[key].coords,
                        },
                    }))
                    .filter(Boolean),
            });
        }
    }

    remove(features: Feature[]) {
        const { categoryLayersFeatures, groupped } = this.filterByCategoryLayers(features);
        if (this.investObjectManager) {
            this.investObjectManager.remove(
                categoryLayersFeatures.map((n) => n.item.id).filter(Boolean),
            );
        }
        for (let key in groupped) {
            if (this.objectManagersList[key]) {
                this.objectManagersList[key].remove(
                    groupped[key].map((n) => n.item.id).filter(Boolean),
                );
            }
        }
    }

    removeAll() {
        for (let key in this.objectManagersList) {
            if (this.objectManagersList[key]) {
                this.objectManagersList[key].removeAll();
            }
        }
    }

    setObjectOptions(item: { id: string; municipalArea: string }, options: any) {
        if (this.objectManagersList[item.municipalArea]) {
            this.objectManagersList[item.municipalArea].objects.setObjectOptions(item.id, options);
        }
    }
}
