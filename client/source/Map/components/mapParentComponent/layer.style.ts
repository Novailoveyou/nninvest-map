export const layerStyle = {
    'Кадастровые районы:1': {
        color: '#dd0404',
        opacity: 1,
        weight: 0.5,
    },
    'Кадастровые районы:2': {
        color: '#dd0404',
        opacity: 1,
        weight: 0.5,
    },
    'Кадастровые округа:1': {
        color: '#dd0404',
        opacity: 1,
        weight: 0.5,
    },
    'Кадастровые округа:2': {
        color: '#dd0404',
        opacity: 1,
        weight: 0.5,
    },
    'Кадастровые кварталы': {
        color: '#dd0404',
        opacity: 1,
        weight: 0.5,
    },
    'Кадастровые районы:1/label': {
        stroke: false,
    },
    'Кадастровые районы:2/label': {
        stroke: false,
    },
    'Кадастровые округа:1/label': {
        stroke: false,
    },
    'Кадастровые округа:2/label': {
        stroke: false,
    },
    'Кадастровые кварталы/label': {
        stroke: false,
    },
    Здания: {
        stroke: false,
    },
    'Населенные пункты (полигоны)': {
        stroke: false,
    },
    Дороги: {
        stroke: 'blue',
    },
    Кварталы_all: {
        stroke: 'blue',
    },
    'Гидрография линии:2': {
        stroke: false,
    },
    'Гидрография линии:1': {
        stroke: false,
    },
    'Озера (полигоны)_all': {
        stroke: false,
    },
    Парки: {
        stroke: false,
    },
    'ngw:52': {
        weight: 1.5,
        color: '#333',
        dashArray: '6, 3',
    },
    'ngw:37': {
        color: '#A22D7F',
        weight: 1.5,
    },
    'ngw:54': {
        color: '#6F2D0F',
        weight: 2,
    },
    'ngw:56': {
        color: '#212',
        weight: 2.5,
    },
    'ngw:45': {
        color: '#111',
        fill: true,
        fillRule: 'nonzero',
        fillColor: '#FFF',
        weight: 1,
        fillOpacity: 1,
    },
    'ngw:64': {
        weight: 1,
        fill: true,
        color: 'none',
        fillColor: '#C5dDFF',
        fillOpacity: 0.6,
        fillRule: 'nonzero',
    },
    'ngw:42': {
        weight: 1,
        color: '#070f',
    },
    'ngw:40': {
        color: '#FFF',
        type: 1,
        fill: true,
        fillRule: 'nonzero',
        fillColor: '#111',
        weight: 1,
        fillOpacity: 1,
    },
    'ngw:62': {
        weight: 1.5,
        color: '#070f',
        fillColor: '#0cdF0040',
        fill: true,
        fillOpacity: 1,
        fillRule: 'nonzero',
    },
    'ngw:50': {
        weight: 1,
        color: '#07FF',
        fillColor: '#FFF',
        fill: true,
        fillOpacity: 1,
        fillRule: 'nonzero',
    },
    'ngw:48': {
        weight: 1,
        color: 'blueviolet',
        fillColor: '#FFF',
        fill: true,
        fillOpacity: 1,
        fillRule: 'nonzero',
    },
    'ngw:58': {
        color: '#0CB1BB',
    },
    'ngw:60': {
        weight: 1,
        color: 'rgb(55, 120, 255)',
    },
    'ngw:8': {
        weight: 1,
        color: 'orange',
    },
};

export const colors = {
    'https://pkk.rosreestr.ru/arcgis/rest/services/PKK6/CadastreObjects/MapServer/export': [
        {
            name: {
                RUSSIAN: 'Единицы кадастрового деления',
                ENGLISH: 'Cadastral divisions',
            },
            type: 'line',
            color: '#dd0404',
            icon: 'cadastre2.svg',
        },
        {
            name: {
                RUSSIAN: 'Территории зданий и сооружений',
                ENGLISH: 'Territories of buildings and structures',
            },
            type: 'rect',
            color: '#f97c7c',
            fill: '#f97c7c',
        },
    ],
    '?resource=53': [
        {
            type: 'line',
            color: '#000000',
            dashArray: '9,7',
            icon: 'railway.svg',
        },
    ],
    '?resource=38': [
        {
            type: 'line',
            color: '#a951b4',
            icon: 'nn.svg',
        },
    ],
    '?resource=55': [
        {
            type: 'rect',
            color: '#3c4236',
            fill: 'rgb(208, 208, 208)',
            icon: 'aerodrome.svg',
        },
    ],
    '?resource=61': [
        {
            type: 'line',
            color: '#aad3df',
            icon: 'drain.svg',
        },
    ],
    '?resource=57': [
        {
            type: 'rect',
            color: '#fb9a99',
            fill: '#fb9a99',
            icon: 'train_platform.svg',
        },
    ],
    '?resource=46': [
        {
            type: 'circle-rect',
            fill: '#6c7be1',
            color: '#FFF',
            icon: 'train_station.svg',
        },
    ],
    '?resource=65': [
        {
            type: 'rect',
            color: '#ded2d6',
            fill: '#ded2d6',
            icon: 'landuse.svg',
        },
    ],
    '?resource=43': [
        {
            type: 'line',
            color: '#000000',
            icon: 'electric_line.svg',
        },
    ],
    '?resource=41': [
        {
            type: 'circle-rect',
            color: '#111',
            fill: '#fff',
            icon: 'electricity.svg',
        },
    ],
    '?resource=63': [
        {
            type: 'line',
            color: '#809848',
            dashArray: '9,7',
            icon: 'eco.svg',
        },
    ],
    '?resource=51': [
        {
            type: 'circle-rect',
            fill: '#1f78b4',
            color: '#000',
            icon: 'bus_station.svg',
        },
    ],
    '?resource=49': [
        {
            type: 'circle-rect',
            fill: '#33a02c',
            color: '#000',
            icon: 'tram_station.svg',
        },
    ],
    '?resource=9': [
        {
            type: 'line',
            color: 'orange',
            icon: 'highway.svg',
        },
    ],
    '?resource=8': [
        {
            type: 'line',
            color: 'orange',
            icon: 'cadastre2.svg',
        },
    ],
    '?resource=59': [
        {
            type: 'rect',
            color: '#eee',
            fill: '#eee',
            icon: 'parking.svg',
        },
    ],
    'invest_russia:Highways': [
        {
            type: 'line',
            color: '#6a040f',
            fill: '#6a040f',
            icon: 'road.svg',
            name: {
                RUSSIAN: 'Автомобильные дороги федерального значения',
                ENGLISH: 'Federal highways',
            },
        },
        {
            type: 'line',
            color: '#dc2f02',
            fill: '#dc2f02',
            icon: 'road.svg',
            name: {
                RUSSIAN: 'Автомобильные дороги регионального или межмуниципального значения',
                ENGLISH: 'Regional highways',
            },
        },
        {
            type: 'line',
            color: '#f48c06',
            fill: '#f48c06',
            icon: 'road.svg',
            name: {
                RUSSIAN: 'Автомобильные дороги местного значения',
                ENGLISH: 'Local highways',
            },
        },
        {
            type: 'line',
            color: '#ffba08',
            fill: '#ffba08',
            icon: 'road.svg',
            name: {
                RUSSIAN: 'Частные автомобильные дороги',
                ENGLISH: 'Private highways',
            },
        },
    ],
    'invest_russia:RailwayLine': [
        {
            type: 'line',
            color: '#349823',
            fill: '#349823',
            icon: 'railway2.svg',
        },
    ],
    'invest_russia:PowerLines': [
        {
            type: 'line',
            color: '#000000',
            fill: '#000000',
            icon: 'electric_line.svg',
        },
    ],
    'invest_russia:WaterPipeline': [
        {
            type: 'line',
            color: '#3333FF',
            fill: '#3333FF',
            icon: 'pipe.svg',
        },
    ],
    'invest_russia:HeatSupplyNetworks': [
        {
            type: 'line',
            color: '#BB62FF',
            fill: '#BB62FF',
            icon: 'heat_line.svg',
        },
    ],
    // Карты покрытия сотовых операторов
    // yota
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=2g&yota': [
        {
            type: '',
            color: '#EC9783',
            fill: '#EC9783',
        },
    ],
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=3g&yota': [
        {
            type: '',
            color: '#7F82AB',
            fill: '#7F82AB',
        },
    ],
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=lte&yota': [
        {
            type: '',
            color: '#427EC4',
            fill: '#427EC4',
        },
    ],
    // megafon
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=2g': [
        {
            type: 'image',
            href: "data:image/svg+xml,%3Csvg%20id%3D'stripes-svg'%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100%25'%20height%3D'100%25'%3E%3Cdefs%3E%3Cpattern%20id%3D'svg-stripes-pattern-5554'%20patternTransform%3D'rotate(137)'%20width%3D'100%25'%20height%3D'3'%20x%3D'0'%20y%3D'0'%20patternUnits%3D'userSpaceOnUse'%3E%3Cg%3E%3Crect%20x%3D'0'%20y%3D'0'%20width%3D'100%25'%20height%3D'1'%20fill%3D'rgba(80%2C%2080%2C%2080%2C%201)'%3E%3C%2Frect%3E%3Crect%20x%3D'0'%20y%3D'1'%20width%3D'100%25'%20height%3D'2'%20fill%3D'rgba(255%2C%20255%2C%20255%2C%201)'%3E%3C%2Frect%3E%3C%2Fg%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20x%3D'0'%20y%3D'0'%20width%3D'100%25'%20height%3D'100%25'%20fill%3D'url(%23svg-stripes-pattern-5554)'%3E%3C%2Frect%3E%3C%2Fsvg%3E",
        },
    ],
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=3g': [
        {
            type: '',
            color: '#1CA362',
            fill: '#1CA362',
        },
    ],
    'https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=lte': [
        {
            type: '',
            color: '#945ba5',
            fill: '#945ba5',
        },
    ],
    // beeline
    'https://static.beeline.ru/upload/tiles/2G/current/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#FFF3D1',
            fill: '#FFF3D1',
        },
    ],
    'https://static.beeline.ru/upload/tiles/3G/current/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#FFF3A1',
            fill: '#FFF3A1',
        },
    ],
    'https://static.beeline.ru/upload/tiles/4G/current/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#FABB92',
            fill: '#FABB92',
        },
    ],
    // tele2
    'https://msk.tele2.ru/maps/_2g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#C5A2C3',
            fill: '#C5A2C3',
        },
    ],
    'https://msk.tele2.ru/maps/_3g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#FFC9E2',
            fill: '#FFC9E2',
        },
    ],
    'https://msk.tele2.ru/maps/_4g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#FFDDC4',
            fill: '#FFDDC4',
        },
    ],
    // mts
    'https://tiles.qsupport.mts.ru/g2_New/{z}/{x}/{y}/': [
        {
            type: '',
            color: '#DEBABA',
            fill: '#DEBABA',
        },
    ],
    'https://tiles.qsupport.mts.ru/g3_New/{z}/{x}/{y}/': [
        {
            type: '',
            color: '#FF8D8D',
            fill: '#FF8D8D',
        },
    ],
    'https://tiles.qsupport.mts.ru/lte_New/{z}/{x}/{y}/': [
        {
            type: '',
            color: '#E33B3B',
            fill: '#E33B3B',
        },
    ],
    // rostelecom
    'https://rt-static-cdn.rt.ru/maps/2g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#e0d3e3',
            fill: '#e0d3e3',
        },
    ],
    'https://rt-static-cdn.rt.ru/maps/3g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#fadbef',
            fill: '#fadbef',
        },
    ],
    'https://rt-static-cdn.rt.ru/maps/4g/{z}/{x}/{y}.png': [
        {
            type: '',
            color: '#fce9db',
            fill: '#fce9db',
        },
    ],
};
