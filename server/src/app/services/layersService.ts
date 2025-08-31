import BaseStatusClass from '../enums/baseStatus';
import { LayersInterface } from '../global/interface/layers';
import LayersClass from '../models/layers';

class LayersService {
    /**
     * Инициализируем таблицу слоёв
     */
    static initLayers = () => {
        return new Promise((resolve, reject) => {
            LayersClass.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }

                let layers: LayersInterface[] = [
                    Object.assign(new LayersClass.model(), {
                        title: {
                            RUSSIAN: 'Железные дороги',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        availableLanguages: {
                            RUSSIAN: true,
                            ENGLISH: false,
                            JAPANESE: false,
                            CHINESE: false,
                            KOREAN: false,
                        },
                        url: 'http://test27.nextgis.com/api/resource/31/wms',
                        layers: ['railway', 'muni'],
                        status: BaseStatusClass.enum.ACTIVE,
                        format: 'image/png',
                        srs: 'EPSG:3857',
                        version: '1.1.1',
                    }),
                    Object.assign(new LayersClass.model(), {
                        title: {
                            RUSSIAN: 'Автомобильные дороги',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        availableLanguages: {
                            RUSSIAN: true,
                            ENGLISH: false,
                            JAPANESE: false,
                            CHINESE: false,
                            KOREAN: false,
                        },
                        url: 'http://test27.nextgis.com/api/resource/32/wms',
                        layers: ['khab_krai_road'],
                        status: BaseStatusClass.enum.ACTIVE,
                        format: 'image/png',
                        srs: 'EPSG:3857',
                        version: '1.1.1',
                    }),
                    Object.assign(new LayersClass.model(), {
                        title: {
                            RUSSIAN: 'Муниципальные и региональные земли',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        availableLanguages: {
                            RUSSIAN: true,
                            ENGLISH: false,
                            JAPANESE: false,
                            CHINESE: false,
                            KOREAN: false,
                        },
                        url: 'http://test27.nextgis.com/api/resource/45/wms',
                        layers: ['municipal'],
                        status: BaseStatusClass.enum.ACTIVE,
                        format: 'image/png',
                        srs: 'EPSG:3857',
                        version: '1.1.1',
                    }),
                    Object.assign(new LayersClass.model(), {
                        title: {
                            RUSSIAN: 'Кадастровые участки',
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        availableLanguages: {
                            RUSSIAN: true,
                            ENGLISH: false,
                            JAPANESE: false,
                            CHINESE: false,
                            KOREAN: false,
                        },
                        url: 'http://test27.nextgis.com/api/resource/47/wms',
                        layers: ['rosreestr'],
                        status: BaseStatusClass.enum.ACTIVE,
                        format: 'image/png',
                        srs: 'EPSG:3857',
                        version: '1.1.1',
                    }),
                ];
                layers.forEach((item, index) => item.save((error: any) => {
                    if (error) {
                        return reject(error);
                    }
                    if (index === layers.length - 1) {
                        return resolve(true);
                    }
                }));
                return resolve(true);
            });
        });
    };

    static initCoverage = () => {
        return new Promise(async (resolve, reject) => {

            const baseFields = {
                "availableLanguages": {
                    "RUSSIAN": true,
                    "ENGLISH": true
                },
                "srs": null,
                "status": "ACTIVE",
                "version": "1.1.1",
                "layers": [],
                "type": "extent"
            }
            let layers: LayersInterface[] = [
                // megafon
                {
                    "title": {
                        "RUSSIAN": "Мегафон 2G",
                        "ENGLISH": "Megafon 2G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=2g",
                },
                {
                    "title": {
                        "RUSSIAN": "Мегафон 3G",
                        "ENGLISH": "Megafon 3G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=3g",
                },
                {
                    "title": {
                        "RUSSIAN": "Мегафон 4G",
                        "ENGLISH": "Megafon 4G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=lte",
                },
                // tele2
                {
                    "title": {
                        "RUSSIAN": "Теле2 2G",
                        "ENGLISH": "Tele2 2G"
                    },
                    "url": "https://msk.tele2.ru/maps/_2g/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Теле2 3G",
                        "ENGLISH": "Tele2 3G"
                    },
                    "url": "https://msk.tele2.ru/maps/_3g/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Теле2 4G",
                        "ENGLISH": "Tele2 4G"
                    },
                    "url": "https://msk.tele2.ru/maps/_4g/{z}/{x}/{y}.png",
                },
                // mts
                {
                    "title": {
                        "RUSSIAN": "МТС 2G",
                        "ENGLISH": "MTS 2G"
                    },
                    "url": "https://tiles.qsupport.mts.ru/g2_New/{z}/{x}/{y}/",
                },
                {
                    "title": {
                        "RUSSIAN": "МТС 3G",
                        "ENGLISH": "MTS 3G"
                    },
                    "url": "https://tiles.qsupport.mts.ru/g3_New/{z}/{x}/{y}/",
                },
                {
                    "title": {
                        "RUSSIAN": "МТС 4G",
                        "ENGLISH": "MTS 4G"
                    },
                    "url": "https://tiles.qsupport.mts.ru/lte_New/{z}/{x}/{y}/",
                },
                // beeline
                {
                    "title": {
                        "RUSSIAN": "Билайн 2G",
                        "ENGLISH": "Beeline 2G"
                    },
                    "url": "https://static.beeline.ru/upload/tiles/2G/current/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Билайн 3G",
                        "ENGLISH": "Beeline 3G"
                    },
                    "url": "https://static.beeline.ru/upload/tiles/3G/current/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Билайн 4G",
                        "ENGLISH": "Beeline 4G"
                    },
                    "url": "https://static.beeline.ru/upload/tiles/4G/current/{z}/{x}/{y}.png",
                },
                // yota
                {
                    "title": {
                        "RUSSIAN": "Yota 2G",
                        "ENGLISH": "Yota 2G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=2g&yota",
                },
                {
                    "title": {
                        "RUSSIAN": "Yota 3G",
                        "ENGLISH": "Yota 3G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=3g&yota",
                },
                {
                    "title": {
                        "RUSSIAN": "Yota 4G",
                        "ENGLISH": "Yota 4G"
                    },
                    "url": "https://coverage-map.megafon.ru/{z}/{x}/{y}.png?layers=lte&yota",
                },
                // rostelecom
                {
                    "title": {
                        "RUSSIAN": "Ростелеком 2G",
                        "ENGLISH": "Rostelecom 2G"
                    },
                    "url": "https://rt-static-cdn.rt.ru/maps/2g/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Ростелеком 3G",
                        "ENGLISH": "Rostelecom 3G"
                    },
                    "url": "https://rt-static-cdn.rt.ru/maps/3g/{z}/{x}/{y}.png",
                },
                {
                    "title": {
                        "RUSSIAN": "Ростелеком 4G",
                        "ENGLISH": "Rostelecom 4G"
                    },
                    "url": "https://rt-static-cdn.rt.ru/maps/4g/{z}/{x}/{y}.png",
                },
            ]
            try {
                await LayersClass.model.insertMany(layers.map(layer => ({ ...baseFields, ...layer})));
                //await Promise.all(layers.map(async item => await item.save()));
                resolve(true);
            } catch (err) {
                resolve(err)
            }
        })
    }
}

export default LayersService;
