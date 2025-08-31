/*global WS_INVEST_MAP_GLOBAL_IP*/
/*global WS_INVEST_MAP_TEMPLATE_FOLDER*/
/*global DEFAULT_MAP_VIEW_CORNER*/

const globalConfig = {
    // api: 'https://newmap.nn-invest.ru/api',
    // api: 'http://localhost:8000/api',
    api: WS_INVEST_MAP_GLOBAL_IP ? WS_INVEST_MAP_GLOBAL_IP : '/api',
    templateFolder: WS_INVEST_MAP_TEMPLATE_FOLDER ? WS_INVEST_MAP_TEMPLATE_FOLDER : '',
    mapViewCorner: DEFAULT_MAP_VIEW_CORNER
        ? DEFAULT_MAP_VIEW_CORNER
        : [
              {
                  lat: 62.734600877063585,
                  lng: 130.29785156250003,
              },
              {
                  lat: 46.55886030311719,
                  lng: 146.95312500000003,
              },
          ],
    pageSize: 10,
    maxPageSize: 1000,
    defaultCenterMapLat: 52.925,
    defaultCenterMapLng: 137.153,
    defaultMapZoom: 5,
    defaultMarkerSize: 20,
    defaultIconColor: '#cfd8dc',
};

export { globalConfig };
