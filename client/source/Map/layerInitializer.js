/*global ymaps*/
import { LanguageService } from '../Global/services/languageService';
import { mapFeatureParams } from 'source/defineLayerWMS';
import InvestMarkerTemplate from './templates/nn/InvestMarkerTemplate';
import { TYPE_OBJECT } from './enums/typeObject';
import { initDisabledTypes } from './templates/municipalAreaCenters';
import { classIdAliasMap } from '../investPropertiesMap';
import { largeNNTiles } from 'source/Admin/services/coordsServise';
import { generateMRSKBalloonLayout } from '../defineLayerWMS';
// Минимальный набор цветов
const objectIconColors = [
    '#87bc45',
    '#665191',
    '#50e991',
    '#e6d800',
    '#9b19f5',
    '#fa4d56',
    '#dc0ab4',
    '#b3d4ff',
    '#00bfa0',
    '#ff7eb6',
    '#2f4b7c',
    '#ff9300',
    '#d4bbff',
    '#ba4e00',
];
const categoryLayersProps = {
    [TYPE_OBJECT.ENGINEERING.value]: {
        icon: 'Icon_CATEGORY_93.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        iconColor: objectIconColors[9],
    },
    [TYPE_OBJECT.MINERAL.value]: {
        icon: 'Icon_CATEGORY_6.svg',
        group: undefined,
        iconColor: objectIconColors[10],
    },
};

export const LAYER_TYPE = {
    SUPPORT: 'support',
    LINEAR: 'linear',
    INVEST_RUSSIA: 'investrussia',
    INVEST_OBJECT: 'investobject',
    CATEGORY: 'category',
    COVERAGE: 'coverage',
    WMS: 'wms',
    MRSK: 'msrk',
};
// Пропсы для плейсмарка объектов инвесткарты РФ
export const generatePlacemarkProps = (icon, isActive = false) => ({
    iconLayout: ymaps.templateLayoutFactory.createClass(
        InvestMarkerTemplate({ icon: icon, isActive: isActive }),
    ),
    iconImageSize: [36, 36],
    iconImageOffset: [-18, -18],
    iconShape: {
        type: 'Circle',
        coordinates: [0, 0],
        radius: 18,
    },
    hideIconOnBalloonOpen: false,
});
// Пропсы для плейсмарка собственных объектов
export const generatePlacemarkPropsByCategory = (category, type) => {
    if (!category || !type || !initDisabledTypes.includes(type.value))
        return {
            properties: {},
            options: {},
        };
    const categoryProps = categoryLayersProps[type.value] || {};
    return {
        properties: {
            category: LanguageService.getItemBySelectLanguage(category.name),
            icon: categoryProps.icon,
        },
        options: {
            iconColor: categoryProps.iconColor,
        },
    };
};
// Список конфигов для слоев инвесткарты РФ
export const investRussiaLayers = [
    // TRANSPORT_INFRASTRUCTURE
    {
        layers: 'invest_russia:Highways',
        title: LanguageService.LANGUAGES_ITEMS.DESIGNED_HIGHWAYS,
        icon: 'road.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'layer',
        styleOptions: {
            fillColor: '#00CC00',
            fillVariants: {
                [classIdAliasMap.HighwaysFederal]: '#6a040f',
                [classIdAliasMap.HighwaysRegional]: '#dc2f02',
                [classIdAliasMap.HighwaysLocal]: '#f48c06',
                [classIdAliasMap.HighwaysPrivate]: '#ffba08',
            },
        },
    },
    {
        layers: 'invest_russia:passengerTransportFacilities',
        title: LanguageService.LANGUAGES_ITEMS.PASSENGER_TRANSPORT,
        icon: 'bus_station.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[0],
        },
    },
    {
        layers: 'invest_russia:RailwayLine',
        title: LanguageService.LANGUAGES_ITEMS.RAILWAYS,
        icon: 'railway2.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'layer',
        styleOptions: {
            fillColor: '#349823',
        },
    },
    {
        layers: 'invest_russia:railwayFacility',
        title: LanguageService.LANGUAGES_ITEMS.RAILWAY_TRANSPORT,
        icon: 'railway.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[1],
        },
    },
    {
        layers: 'invest_russia:airTransportObj',
        title: LanguageService.LANGUAGES_ITEMS.AIR_TRANSPORT,
        icon: 'aerodrome.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[2],
        },
    },
    {
        layers: 'invest_russia:waterTransportFacilities',
        title: LanguageService.LANGUAGES_ITEMS.WATER_TRANSPORT,
        icon: 'water_transport.svg',
        group: LanguageService.LANGUAGES_ITEMS.TRANSPORT_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[3],
        },
    },
    // ENGINEERING_INFRASTRUCTURE
    {
        layers: 'invest_russia:PowerLines',
        title: LanguageService.LANGUAGES_ITEMS.POWERLINES,
        icon: 'electric_line.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'layer',
        styleOptions: {
            fillColor: '#000000',
        },
    },
    // Замена этого слоя слоем с МРСК
    // {
    //     layers: "invest_russia:electricalSubstations",
    //     title: LanguageService.LANGUAGES_ITEMS.POWER_SUBSTATIONS,
    //     icon: "power_substation.svg",
    //     group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
    //     variant: "object",
    //     styleOptions: {
    //         iconColor: objectIconColors[4]
    //     }
    // },
    {
        layers: 'invest_russia:waterFacility',
        title: LanguageService.LANGUAGES_ITEMS.WATER_FACILITIES,
        icon: 'water_pipe.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[5],
        },
    },
    {
        layers: 'invest_russia:sewerFacility',
        title: LanguageService.LANGUAGES_ITEMS.DISPOSAL_FACILITIES,
        icon: 'waste.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[6],
        },
    },
    {
        layers: 'invest_russia:WaterPipeline',
        title: LanguageService.LANGUAGES_ITEMS.WATERLINE,
        icon: 'pipe.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'layer',
        styleOptions: {
            fillColor: '#3333FF',
        },
    },
    {
        layers: 'invest_russia:powerStations',
        title: LanguageService.LANGUAGES_ITEMS.POWER_STATIONS,
        icon: 'power_station.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[7],
        },
    },
    {
        layers: 'invest_russia:heatSupplyFacilities',
        title: LanguageService.LANGUAGES_ITEMS.HEAT_FACILITIES,
        icon: 'industry.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'object',
        styleOptions: {
            iconColor: objectIconColors[8],
        },
    },
    {
        layers: 'invest_russia:HeatSupplyNetworks',
        title: LanguageService.LANGUAGES_ITEMS.HEAT_NETWORK,
        icon: 'heat_line.svg',
        group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
        variant: 'layer',
        styleOptions: {
            fillColor: '#BB62FF',
        },
    },
    // RISK_AND_PROTECTED_ZONES
    // {
    //     layers: "invest_russia:NaturalRiskZone",
    //     title: LanguageService.LANGUAGES_ITEMS.NATURE_RISK,
    //     icon: "earthquake.svg",
    //     group: LanguageService.LANGUAGES_ITEMS.RISK_AND_PROTECTED_ZONES,
    //     variant: "layer",
    //     styleOptions: {
    //         fillColor: "#FDD2FF",
    //     }
    // },
    // {
    //     layers: "invest_russia:ZonesOfProtectedObj",
    //     title: LanguageService.LANGUAGES_ITEMS.TECH_RISK,
    //     icon: "flame.svg",
    //     group: LanguageService.LANGUAGES_ITEMS.RISK_AND_PROTECTED_ZONES,
    //     variant: "layer",
    //     styleOptions: {
    //         fillColor: "#FDD2FF",
    //     }
    // },
];
// Маппинг гонфига в объект для контроля стоя с инвесткарты РФ
// Может отображать линейный слой в виде геоджейсон или точечные объекты
export const investRussiaLayersItem = ({ layers, styleOptions, title, icon, group, variant }) => ({
    item: {
        id: layers,
        title: title,
        url:
            variant === 'object'
                ? `${window.location.origin}/geoserver/ows?service=WPS&layers=${layers}`
                : `${window.location.origin}/geoserver/wms?layers=${layers}`,
        availableLanguages: {
            RUSSIAN: true,
            ENGLISH: true,
        },
        status: 'ACTIVE',
    },
    icon: icon,
    compile:
        variant === 'object'
            ? new InvestObjectLayer(`${window.location.origin}/geoserver/ows?typename=${layers}`, {
                  layer: layers,
                  properties: {
                      category: LanguageService.getItemBySelectLanguage(title),
                      icon: icon,
                  },
                  styleOptions: {
                      ...styleOptions,
                      ...generatePlacemarkProps(icon),
                  },
              })
            : new ymaps.WMSGeoJsonCollection(
                  `${window.location.origin}/geoserver/wms?layers=${layers}`,
                  {
                      size: 256,
                      width: 256,
                      height: 256,
                      transparent: true,
                      request: 'GetMap',
                      crs: 'EPSG:3857',
                      properties: {
                          category: LanguageService.getItemBySelectLanguage(title),
                          icon: icon,
                      },
                      styleOptions: {
                          strokeWidth: 2,
                          zIndex: 1000,
                          zIndexHover: 1000,
                          strokeColor: styleOptions.fillColor,
                          fillOpacity: 0.5,
                          hintCloseTimeout: 0,
                          hintOpenTimeout: 0,
                          ...styleOptions,
                          //balloonContentLayout: generateInvestLayerBalloonContent(LanguageService.getItemBySelectLanguage(title)),
                      },
                  },
              ),
    on: false,
    type: variant === 'object' ? LAYER_TYPE.INVEST_OBJECT : LAYER_TYPE.INVEST_RUSSIA,
    group: group,
    isCoverage: false,
});
// Маппинг гонфига в объект для контроля оинейных объектов через слой, создаваемый в админке. (Сейчас не используется)
export const objectLayersItem = (n, initLayer) => ({
    item: {
        id: n._id,
        title: n.title,
        url: '',
        availableLanguages: {
            RUSSIAN: true,
            ENGLISH: true,
        },
        status: 'ACTIVE',
        layers: [],
        version: '1.1.1',
        srs: null,
    },
    icon: 'default.svg',
    compile: null,
    on: n._id === initLayer,
    type: LAYER_TYPE.LINEAR,
    group: LanguageService.LANGUAGES_ITEMS.ADDITIONAL_OBJECT_LAYERS,
    isCoverage: false,
});
// Маппинг гонфига в объект для контроля слоя "На сопровождении"
export const investSupportLayer = (isInitActive = false) => ({
    item: {
        id: 'isInvestSupport',
        title: LanguageService.LANGUAGES_ITEMS.INVESTSUPPORT,
        url: '',
        availableLanguages: {
            RUSSIAN: true,
            ENGLISH: true,
        },
        status: 'ACTIVE',
        layers: [],
        version: '1.1.1',
        srs: null,
    },
    icon: 'support.svg',
    compile: null,
    on: isInitActive,
    type: LAYER_TYPE.SUPPORT,
    group: 'support',
    isCoverage: false,
});

// Маппинг гонфига в объект для МРСК
export const MRSKObjectLayer = (initActive = false) => ({
    item: {
        id: 'mrsk',
        title: LanguageService.LANGUAGES_ITEMS.POWER_SUBSTATIONS,
        url: '',
        availableLanguages: {
            RUSSIAN: true,
            ENGLISH: true,
        },
        status: 'ACTIVE',
        layers: [],
        version: '1.1.1',
        srs: null,
    },
    icon: 'transformer.svg',
    compile: new MRSKObjectsCollection(),
    on: initActive,
    type: LAYER_TYPE.MRSK,
    group: LanguageService.LANGUAGES_ITEMS.ENGINEERING_INFRASTRUCTURE,
    isCoverage: false,
});
// Маппинг гонфига в объект для контроля отображения наших категорий в виде слоя
export const mapCategoryToLayer = (category) => {
    const realCategory = category.child.length === 1 ? category.child[0] : category;
    const categoryProps = categoryLayersProps[category.category && category.category.value] || {};
    return {
        item: {
            id: category.id,
            title: realCategory.name,
            url: '',
            availableLanguages: {
                RUSSIAN: true,
                ENGLISH: true,
            },
            status: 'ACTIVE',
            layers: [],
            version: '1.1.1',
            srs: null,
        },
        icon: categoryProps.icon,
        compile: category.child.map((n) => n.id),
        on: false,
        type: LAYER_TYPE.CATEGORY,
        group: categoryProps.group,
        isCoverage: false,
    };
};
// Функция для получения и хранения объектов с инвесткарты РФ
export function InvestObjectLayer(baseUrl, options) {
    this.collection = [];
    var opts = options;
    this.bbox = '4649817.3046,7241338.3116,5321240.1611,7977579.7681';
    this.bboxLower = '4651040.2971,7257237.2135,5166531.6159,7670608.6625';
    this.bboxUpper = '4766613.0839,7670608.6625,5322463.1536,7969018.8209';
    this.oldPolygonNN = [
        [55.031569975824446, 41.82102978229523],
        [54.96525491578021, 42.05723583698272],
        [54.946287529655095, 42.40605175495149],
        [54.78152655169548, 42.41154491901398],
        [54.73228420574633, 43.03776562213898],
        [54.82753751964312, 43.62004101276396],
        [54.789463231626534, 43.842514157295234],
        [54.617682598369775, 44.05674755573271],
        [54.43396378618601, 44.652755856513984],
        [54.47237368675281, 45.19108593463897],
        [54.713206496612884, 45.122421383857734],
        [54.96525491578021, 45.62779247760772],
        [54.98263378778032, 46.07548534870148],
        [55.47710306145445, 46.45451366901397],
        [55.68558084936824, 46.02055370807647],
        [56.00002336371586, 46.272334707669586],
        [56.54802119821271, 45.91728662505347],
        [56.83065684827212, 46.062855472709714],
        [56.944916803681004, 46.82915185942846],
        [57.44922944138779, 46.91758893702679],
        [57.51136463646746, 47.51909040187055],
        [57.8219176495677, 47.670152413589285],
        [57.89365514451336, 47.83220075343305],
        [58.04252650047219, 47.510850655776785],
        [58.10655407396797, 44.860398995620535],
        [57.747946827897856, 44.64454040177951],
        [57.46340697262598, 43.727182003342],
        [57.09336568942509, 43.426851218675715],
        [57.05147892509601, 43.613618796800715],
        [56.799159974157895, 42.817110007738194],
        [56.51173060645228, 42.72097963664445],
        [56.44637514318998, 42.57541078898821],
        [56.153174364782004, 42.76492494914443],
        [55.61187918595698, 42.039710808423116],
        [55.49978795230994, 42.06992321076682],
        [55.11753038750932, 41.74582653107936],
        [55.031569975824446, 41.82102978229523],
    ];
    this.polygonNN = [
        [55.07171933138196, 41.793045274064276],
        [55.05103280510266, 41.846073567867236],
        [55.07546648605378, 41.97035640478127],
        [54.983960344391, 41.997135579585944],
        [54.94998662874325, 42.230595052242165],
        [54.998962793507765, 42.44757503271092],
        [54.790796192361356, 42.41461604833595],
        [54.74712653298116, 42.80600398778907],
        [54.80825080315702, 43.50912898778907],
        [54.88986945191032, 43.50088924169533],
        [54.809044014664764, 43.74533504247656],
        [54.79158974802272, 43.90601009130471],
        [54.73441374180293, 43.910129964351576],
        [54.70897613460679, 44.05295222997657],
        [54.638940006053836, 44.06119197607033],
        [54.4665182661496, 44.59128230810158],
        [54.48811103389005, 44.767063558101576],
        [54.45451733579902, 44.911259114742194],
        [54.4649183463369, 45.143345296382826],
        [54.5328595382544, 45.1584514975547],
        [54.57197409953338, 45.067814290523444],
        [54.653275449856785, 45.098026692867194],
        [54.73044017262432, 45.04446834325783],
        [54.78127230405487, 45.11862605810156],
        [54.73918150815465, 45.206516683101576],
        [54.86294571059166, 45.26007503271094],
        [54.87552132631876, 45.44118187080962],
        [55.09270132317423, 45.505726548544],
        [55.09585160111858, 45.58125755440337],
        [55.16509465462614, 45.640309068075254],
        [55.16588081449441, 45.717213364950254],
        [54.988602210377955, 45.68837425362213],
        [54.992550310835476, 46.01109764229401],
        [55.08561228614322, 46.09624168526275],
        [55.159591099618986, 46.05092308174712],
        [55.275789610832376, 46.24455711495023],
        [55.38148452640902, 46.25829002510649],
        [55.41665327630958, 46.40797874580962],
        [55.48767630908396, 46.41484520088774],
        [55.56246257684785, 46.152546616903386],
        [55.64098991927406, 46.03581688057525],
        [55.639436454237995, 45.97539207588774],
        [55.69609785437847, 45.94517967354399],
        [55.79989214881158, 46.123707505575254],
        [55.86713259431885, 46.116841050497115],
        [55.887976585497086, 46.18550560127838],
        [55.9473588572645, 46.11409446846587],
        [56.020496889357766, 46.20747825752837],
        [56.11114871396032, 46.07289573799711],
        [56.14566296473643, 46.12782737862212],
        [56.18780482302341, 46.09212181221588],
        [56.177848210670454, 45.97539207588774],
        [56.2451961876703, 45.92183372627838],
        [56.316241707720586, 45.98500511299713],
        [56.43207398604057, 45.97951194893461],
        [56.469339329883425, 45.68562767159088],
        [56.59303972372544, 45.67189476143463],
        [56.63090337536901, 45.97401878487212],
        [56.84825676823428, 45.965779038778386],
        [56.930190058663165, 46.76778099190337],
        [57.224105973137526, 46.87764427315337],
        [57.34384019908378, 46.759541245809636],
        [57.49055542584634, 46.85567161690338],
        [57.4779818149244, 47.03557273995024],
        [57.531943653925396, 47.27452537666901],
        [57.503124691803414, 47.4997451032315],
        [57.84614571484961, 47.66326909117919],
        [57.87908197753556, 47.78549199156981],
        [57.92952551102792, 47.77313237242921],
        [58.01581680894116, 47.416494619620785],
        [58.066479385126364, 46.33535352365206],
        [58.05884033144408, 45.75859510318439],
        [57.952407057120695, 45.696797007481265],
        [57.97211386903676, 45.53612195865312],
        [58.03699640680396, 45.521015757481244],
        [58.061751842165044, 45.24910413638751],
        [58.094489926349006, 45.236744517246876],
        [58.09376274077606, 44.84947645084062],
        [57.96335662822674, 44.78081190005938],
        [57.865421476643874, 44.850849741856244],
        [57.715810977342365, 44.71626722232501],
        [57.70625586600133, 44.56245862857501],
        [57.53456916745193, 44.34410535709063],
        [57.52274962309715, 44.236988657871876],
        [57.42731394699469, 43.856587046543765],
        [57.61867214247145, 43.50914441959062],
        [57.48504914917007, 43.289417857090626],
        [57.15007027540957, 43.0543489019959],
        [56.89929204825884, 43.22577408752621],
        [56.81277159293979, 42.8577320953387],
        [56.67694459854, 42.77670792541683],
        [56.58232998773857, 42.90579728088557],
        [56.53082396588908, 42.793479862216365],
        [56.479118536212965, 42.85086564026059],
        [56.469237945038664, 42.61603287658871],
        [56.40228601367154, 42.598180093385565],
        [56.291709033129905, 42.76984147033869],
        [56.23591735744308, 42.7039235015887],
        [56.181575829009724, 42.75748185119809],
        [56.160890439572, 42.945622720338704],
        [56.091090570945795, 42.64899186096371],
        [55.994834518913606, 42.69278584760137],
        [55.95325063978635, 42.50601826947637],
        [55.79420323190731, 42.35358296674202],
        [55.76247006316258, 42.24509297650764],
        [55.624400562973946, 42.04321919721076],
        [55.4351208759204, 42.091284382757635],
        [55.34757262851957, 41.92648946088262],
        [55.104235039893304, 41.7651277665467],
        [55.07171933138196, 41.793045274064276],
    ];
    this.withinParam =
        'WITHIN(the_geom,POLYGON((' + this.polygonNN.map((n) => n.join(' ')).join(',') + ')))';

    this.activate = async () => {
        if (this.collection.length) return [];
        try {
            return await this.fetchTile();
        } catch (err) {
            // eslint-disable-next-line no-console
            console.log(err);
        }
    };

    this.getUrl = () => {
        var owsParams = {
            service: 'wfs',
            version: '2.0.0',
            request: 'GetFeature',
            //typename: this.opts.layer,
            outputFormat: 'application/json',
            srsname: 'EPSG:4326',
            maxFeatures: '50000',
            CQL_FILTER: this.withinParam,
        };
        const urlParts = baseUrl.split('?');
        const searchParams = new URLSearchParams(urlParts[1] || undefined);
        Object.keys(owsParams)
            .filter((param) => Boolean(owsParams[param]))
            .forEach((param) => {
                searchParams.append(param, owsParams[param]);
            });
        return `${urlParts[0]}?${searchParams.toString()}`;
    };

    this.applyCoords = (m) => [m[1], m[0]];

    this.mapFeature = (feature) => {
        feature.properties.category = opts.properties.category;
        feature.properties.icon = opts.properties.icon;
        switch (feature.geometry.type) {
            case 'Point': {
                feature.properties = mapFeatureParams(feature.properties);
                feature.options = { ...opts.styleOptions };
                feature.geometry.coordinates = this.applyCoords(feature.geometry.coordinates);
                return feature;
            }
            case 'MultiPoint': {
                feature.properties = mapFeatureParams(feature.properties);
                feature.options = { ...opts.styleOptions };
                feature.geometry.type = 'Point';
                // Упрощение, Берется только 1 координата мультипоинта. На данный момент существует только 2 объекта, у которого координат больше.
                feature.geometry.coordinates = this.applyCoords(feature.geometry.coordinates[0]);
                return feature;
            }
        }
        return feature;
    };

    this.fetchTile = async () => {
        if (!baseUrl) return [];
        const json = await fetch(this.getUrl());
        const resp = await json.json();
        if (!Array.isArray(resp.features)) return [];
        this.collection = resp.features.map(this.mapFeature);
        return this.collection;
    };

    return this;
}

export function MRSKObjectsCollection() {
    this.verboseObjectsMap = new Map();
    this.collection = [];
    this.tpCollection = [];

    //map.geoObjects.add(this.tpCollection);

    this.availableTypes = {
        PS: 'ps',
        TP: 'tp',
        RP: 'rp',
    };

    this.getObjectData = async (id) => {
        if (this.verboseObjectsMap.has(id)) return this.verboseObjectsMap.get(id);
        const response = await this.fetchObjectData(id);
        response.consumers = (response.consumers || []).map(this.mapFeature);
        this.verboseObjectsMap.set(id, response);
        this.tpCollection.push(...response.consumers);
        return response;
    };

    this.fetchObjectData = async (id) => {
        const remoteId = id.includes('.') ? id.split('.').pop() : id;
        const currentUrl = `${window.location.origin}/map-object/data?id=${remoteId}`;
        const json = await fetch(currentUrl, {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
            },
        });
        const resp = await json.json();
        if (!resp) return null;
        return resp;
    };

    this.activate = async () => {
        if (this.collection.length) return this.collection;
        const response = await Promise.all(
            largeNNTiles.map(
                async (tile) =>
                    await this.fetchTile(tile, [this.availableTypes.PS, this.availableTypes.RP]),
            ),
        );
        this.collection = response.flat();
        return this.collection;
    };

    this.getUrl = (tile, types) => {
        var pixelBounds = [
            [tile.x * 256, tile.y * 256],
            [(tile.x + 1) * 256, (tile.y + 1) * 256],
        ];
        var bounds = pixelBounds.map(function (pixelPoint) {
            return ymaps.projection.sphericalMercator.fromGlobalPixels(pixelPoint, tile.z);
        });

        return `${window.location.origin}/site/geojson?${bounds
            .map((x) => x.map((n) => 'bounds%5B%5D=' + n).join('&'))
            .join('&')}&${types.map((n) => 'type%5B%5D=' + n).join('&')}`;
    };

    this.applyCoords = (m) => [m[1], m[0]];

    this.titleByType = (type) => {
        if (type === this.availableTypes.PS) return 'Центры питания';
        if (type === this.availableTypes.RP) return 'Распределительные пункты';
        if (type === this.availableTypes.TP) return 'Трансформаторные подстанции';
    };

    this.chooseIconByType = (type) => {
        if (type === this.availableTypes.PS) return 'transformer.svg';
        if (type === this.availableTypes.RP) return 'distribution.svg';
        if (type === this.availableTypes.TP) return 'power_substation.svg';
    };

    this.chooseIconColorByType = (type) => {
        if (type === this.availableTypes.PS) return objectIconColors[4];
        if (type === this.availableTypes.RP) return objectIconColors[11];
        if (type === this.availableTypes.TP) return objectIconColors[12];
    };

    this.mapFeature = (feature) => {
        feature.geometry.coordinates = this.applyCoords(feature.geometry.coordinates);
        feature.id = `${feature.properties.type}.${feature.properties.id}`;
        feature.properties.hintContent = feature.properties.name;
        (feature.properties.category = this.titleByType(feature.properties.type)),
            (feature.properties.icon = this.chooseIconByType(feature.properties.type));
        feature.properties = {
            ...feature.properties,
            ...generateMRSKBalloonLayout(feature.properties),
        };
        feature.options = {
            iconColor: this.chooseIconColorByType(feature.properties.type),
            ...generatePlacemarkProps(this.chooseIconByType(feature.properties.type)),
        };
        if (feature.properties.polygon) {
            feature.properties.polygon = new ymaps.Polygon(
                [feature.properties.polygon.geometry.coordinates[0].map(this.applyCoords)],
                {},
                {
                    fillColor: feature.options.iconColor,
                    strokeColor: feature.options.iconColor,
                    fillOpacity: 0.3,
                    strokeWidth: 2,
                },
            );
        }
        return feature;
    };

    this.fetchTile = async (tile, types) => {
        const currentUrl = this.getUrl(tile, types);
        const json = await fetch(currentUrl, {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
            },
        });
        const resp = await json.json();
        if (!Array.isArray(resp)) return [];
        //resp.forEach(this.addFeature);
        return resp.map(this.mapFeature);
    };

    return this;
}
