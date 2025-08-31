import MunicipalArea from './app/models/municipalArea';
import ObjectEntity from './app/models/objectEntity';
import Category from './app/models/category';
import Industry from './app/models/infustry';
import fs from 'fs';
import path from 'path';

async function initMunicipalArea() {
    await Promise.all([
        MunicipalArea.model.create({
            title: 'Нижегородский район',
        }),
        MunicipalArea.model.create({
            title: 'Раменский район',
        }),
        MunicipalArea.model.create({
            title: 'Всеволожский район',
        }),
    ]);
}

const nn = {
    latitude: 56.32867,
    longitude: 44.00205,
};

function distance(lat1: number, lon1: number, lat2: number, lon2: number) {
    if (lat1 === lat2 && lon1 === lon2) {
        return 0;
    } else {
        let radlat1 = (Math.PI * lat1) / 180;
        let radlat2 = (Math.PI * lat2) / 180;
        let theta = lon1 - lon2;
        let radtheta = (Math.PI * theta) / 180;
        let dist =
            Math.sin(radlat1) * Math.sin(radlat2) +
            Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);
        if (dist > 1) {
            dist = 1;
        }
        dist = Math.acos(dist);
        dist = (dist * 180) / Math.PI;
        dist = dist * 60 * 1.1515;

        dist = dist * 1.609344;

        return dist;
    }
}

function latlng2distance(lat1, long1, lat2, long2) {
    //радиус Земли
    const R = 6372795;
    //перевод коордитат в радианы
    lat1 *= Math.PI / 180;
    lat2 *= Math.PI / 180;
    long1 *= Math.PI / 180;
    long2 *= Math.PI / 180;
    //вычисление косинусов и синусов широт и разницы долгот
    const cl1 = Math.cos(lat1);
    const cl2 = Math.cos(lat2);
    const sl1 = Math.sin(lat1);
    const sl2 = Math.sin(lat2);
    const delta = long2 - long1;
    const cdelta = Math.cos(delta);
    const sdelta = Math.sin(delta);
    //вычисления длины большого круга
    const y = Math.sqrt(
        Math.pow(cl2 * sdelta, 2) + Math.pow(cl1 * sl2 - sl1 * cl2 * cdelta, 2)
    );
    const x = sl1 * sl2 + cl1 * cl2 * cdelta;
    const ad = Math.atan2(y, x);
    const dist = ad * R; //расстояние между двумя координатами в метрах
    return dist / 1000;
}

function getRandomInt(min: number, max: number) {
    // получить случайное число от (min-0.5) до (max+0.5)
    let rand = min - 0.5 + Math.random() * (max - min + 1);
    return Math.round(rand);
}

async function initDistanceToNN() {
    const items = await ObjectEntity.model.find({});
    const mAreas = await MunicipalArea.model.find({});
    for (let item of items) {
        item.sumInvestments = getRandomArbitrary(0, 100);
        item.area = getRandomArbitrary(0, 100);
        item.municipalArea =
            mAreas[Math.floor(getRandomArbitrary(0, mAreas.length - 1))]._id;

        await ObjectEntity.model.findByIdAndUpdate(item._id, item);
        // if (item.visualType !== 'POINT') {
        //     item.distanceToNN = 0;
        //     continue;
        // }

        const coords =
            Array.isArray(item.coords) && item.coords[0]
                ? item.coords[0][0]
                : null;
        if (coords === null) {
            continue;
        }

        item.distanceToNN = latlng2distance(
            coords.latitude,
            coords.longitude,
            nn.latitude,
            nn.longitude
        );

        await ObjectEntity.model.findByIdAndUpdate(item._id, item);
    }
}

import axios from 'axios';
import AppService from './app/services/appService';

async function initObjects() {
    const { data } = await axios.post(
        'http://newmap.nn-invest.com/api/objects-service/getobjects'
    );
    console.log('initObjects -> data', data.length);
    for (let item of data) {
        delete item._id;
        await ObjectEntity.model.create(item);
    }
}

async function objectCategories() {
    const objects = await ObjectEntity.model.find({});
    // const categories = await Category.model.find({});
    const industries = await Industry.model.find({});

    for (let object of objects) {
        // const category = categories[getRandomInt(0, categories.length - 1)];
        const industry = industries[getRandomInt(0, industries.length - 1)];

        // console.log(category);
        // object.category = category._id;
        object.industry = industry._id;

        await ObjectEntity.model.findByIdAndUpdate(object._id, object);
    }
}

async function syncImages() {
    let objects = await ObjectEntity.model.find({});
    for (let object of objects) {
        let photos = [];
        if (object.photo != null) {
            photos.push(object.photo);
        }

        object.photos = photos;
        object.photoComments = photos.map((photo) => ({
            photo: photo,
            comment: '',
        }));

        object.phone =
            !object.phone || object.phone === '+7 (831) 469-03-60'
                ? '8 (831) 469-08-81'
                : object.phone;
        // object.status = 'ACTIVE';

        await ObjectEntity.model.findByIdAndUpdate(object._id, object);
    }
}

async function syncTranslatedFields() {
    let objects = await ObjectEntity.model.find({});
    for (let object of objects) {
        // console.log('------------------------------');
        // console.log("🚀 ~ file: initializer.ts ~ object.cadastralNumber", object.cadastralNumber)
        const cNumber = String(object.cadastralNumber);
        // console.log("🚀 ~ file: initializer.ts ~ cNumber", cNumber)
        object.cadastralNumber = {
            RUSSIAN: cNumber,
            ENGLISH: '',
            JAPANESE: '',
            CHINESE: '',
            KOREAN: '',
        };
        // console.log("🚀 ~ file: initializer.ts ~ object.cadastralNumber", object.cadastralNumber)
        
        object.cadastralNumber.RUSSIAN = object.cadastralNumber.RUSSIAN.replace('{}', '')
        object.cadastralNumber.ENGLISH = object.cadastralNumber.ENGLISH.replace('{}', '')
        object.cadastralNumber.JAPANESE = object.cadastralNumber.JAPANESE.replace('{}', '')
        object.cadastralNumber.CHINESE = object.cadastralNumber.CHINESE.replace('{}', '')
        object.cadastralNumber.KOREAN = object.cadastralNumber.KOREAN.replace('{}', '')
        
        object.cadastralNumber.RUSSIAN = object.cadastralNumber.RUSSIAN.replace("'", '')
        object.cadastralNumber.ENGLISH = object.cadastralNumber.ENGLISH.replace("'", '')
        object.cadastralNumber.JAPANESE = object.cadastralNumber.JAPANESE.replace("'", '')
        object.cadastralNumber.CHINESE = object.cadastralNumber.CHINESE.replace("'", '')
        object.cadastralNumber.KOREAN = object.cadastralNumber.KOREAN.replace("'", '')

        object.cadastralNumber.RUSSIAN = object.cadastralNumber.RUSSIAN.replace("'", '')
        object.cadastralNumber.ENGLISH = object.cadastralNumber.ENGLISH.replace("'", '')
        object.cadastralNumber.JAPANESE = object.cadastralNumber.JAPANESE.replace("'", '')
        object.cadastralNumber.CHINESE = object.cadastralNumber.CHINESE.replace("'", '')
        object.cadastralNumber.KOREAN = object.cadastralNumber.KOREAN.replace("'", '')

        console.log("🚀 ~ file: initializer.ts ~ object", object.cadastralNumber)
        await ObjectEntity.model.findByIdAndUpdate(object._id, object);
    }
}

import TypeOfOwnership from './app/models/typeOfOwnership';
import BaseStatusClass from './app/enums/baseStatus';
import LayersClass from './app/models/layers';
import { LayersInterface } from './app/global/interface/layers';

async function syncObjectsWithTypeOfOwnerships() {
    let objects = await ObjectEntity.model.find({});

    let typesMap = {
        MUNICIPAL: 'Муниципальная',
        REGIONAL: 'Региональная',
        FEDERAL: 'Приватная',
        PRIVATE: 'Частная',
        UNLIMITED: 'Неразграниченная',
    };

    for (let object of objects) {
        let type = typesMap[object.typeOfOwnership];
        console.log(
            'syncObjectsWithTypeOfOwnerships -> type',
            type,
            object.typeOfOwnership
        );
        if (type !== undefined) {
            const findType = await TypeOfOwnership.model.findOne({
                title: type,
            });
            // console.log("syncObjectsWithTypeOfOwnerships -> findType", findType)
            let typeId = undefined;
            if (!findType) {
                let newType = await TypeOfOwnership.model.create({
                    title: type,
                });
                typeId = newType._id;
            } else {
                typeId = findType._id;
            }
            object.typeOfOwnership = typeId;
            await ObjectEntity.model.findByIdAndUpdate(object._id, object);
        }
    }
}

async function draftEmptyCoordsObjects() {
    let objects = await ObjectEntity.model.find({});
    for (let object of objects) {
        if (!object.coords.length) {
            object.status = 'DRAFT';
            await ObjectEntity.model.findByIdAndUpdate(object._id, object);
        }
    }
}

async function changeLayers() {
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
                    // url: 'http://test27.nextgis.com/api/resource/31/wms',
                    url:
                        'http://invest-nn.nextgis.com/api/component/render/image?resource=7',
                    layers: ['railway', 'muni'],
                    status: BaseStatusClass.enum.ACTIVE,
                    format: 'image/png',
                    srs: 'EPSG:3857',
                    version: '1.1.1',

                    type: 'extent',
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
                    // url: 'http://test27.nextgis.com/api/resource/32/wms',
                    // url: 'http://invest-nn.nextgis.com/api/component/render/image?resource=9&extent=4893040.589244156,7615719.115847881,4905337.396169533,7625187.752726707&size=1287,991',
                    url:
                        'http://invest-nn.nextgis.com/api/component/render/image?resource=9',
                    layers: ['khab_krai_road'],
                    status: BaseStatusClass.enum.ACTIVE,
                    format: 'image/png',
                    srs: 'EPSG:3857',
                    version: '1.1.1',

                    type: 'extent',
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
                    // url: 'http://test27.nextgis.com/api/resource/45/wms',
                    url:
                        'http://invest-nn.nextgis.com/api/component/render/image?resource=13',
                    layers: ['municipal'],
                    status: BaseStatusClass.enum.ACTIVE,
                    format: 'image/png',
                    srs: 'EPSG:3857',
                    version: '1.1.1',

                    type: 'extent',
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
                    // url: 'http://test27.nextgis.com/api/resource/47/wms',
                    url:
                        'https://pkk.rreestronline.ru/arcgis/rest/services/PKK6/Cadastre/MapServer/export?format=PNG32&bboxSR=102100&imageSR=102100&transparent=true&f=image',

                    layers: ['rosreestr'],
                    status: BaseStatusClass.enum.ACTIVE,
                    format: 'image/png',
                    srs: 'EPSG:3857',
                    version: '1.1.1',

                    type: 'bbox',
                }),
            ];
            layers.forEach((item, index) =>
                item.save((error: any) => {
                    if (error) {
                        return reject(error);
                    }
                    if (index === layers.length - 1) {
                        return resolve(true);
                    }
                })
            );
            return resolve(true);
        });
    });
}

import MunicipalAreaEntity from './app/models/municipalArea';
import IndustryEntity from './app/models/infustry';
import LandCategoryEntity from './app/models/landCategory';
import TypeOfOwnershipEntity from './app/models/typeOfOwnership';
import LandTenureEntity from './app/models/landTenure';
async function syncLanguages() {
    let municipalAreas = await MunicipalAreaEntity.model.find({});
    for (let municipalArea of municipalAreas) {
        let municipalAreaObj = municipalArea.toObject();
        await MunicipalAreaEntity.model.findByIdAndUpdate(
            municipalArea._id,
            Object.assign({}, municipalAreaObj, {
                title: {
                    RUSSIAN: municipalAreaObj.title,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            })
        );
    }

    let industries = await IndustryEntity.model.find({});
    for (let industry of industries) {
        let industryObj = industry.toObject();
        await IndustryEntity.model.findByIdAndUpdate(
            industry._id,
            Object.assign({}, industryObj, {
                title: {
                    RUSSIAN: industryObj.title,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            })
        );
    }

    let landCategories = await LandCategoryEntity.model.find({});
    for (let landCategory of landCategories) {
        let landCategoryObj = landCategory.toObject();
        await LandCategoryEntity.model.findByIdAndUpdate(
            landCategory._id,
            Object.assign({}, landCategoryObj, {
                title: {
                    RUSSIAN: landCategoryObj.title,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            })
        );
    }

    let typeOfOwnerships = await TypeOfOwnershipEntity.model.find({});
    for (let typeOfOwnership of typeOfOwnerships) {
        let typeOfOwnershipObj = typeOfOwnership.toObject();
        await TypeOfOwnershipEntity.model.findByIdAndUpdate(
            typeOfOwnership._id,
            Object.assign({}, typeOfOwnershipObj, {
                title: {
                    RUSSIAN: typeOfOwnershipObj.title,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            })
        );
    }

    let landTenures = await LandTenureEntity.model.find({});
    for (let landTenure of landTenures) {
        let landTenureObj = landTenure.toObject();
        await LandTenureEntity.model.findByIdAndUpdate(
            landTenure._id,
            Object.assign({}, landTenureObj, {
                title: {
                    RUSSIAN: landTenureObj.title,
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            })
        );
    }
}

export async function init() {
    // await syncLanguages();
    // await changeLayers();
    // await draftEmptyCoordsObjects();
    // await removeAllDraftObjects();
    // await syncObjectsWithTypeOfOwnerships();
    // await updateLink();
    // await updateCoords();
    // await syncImages();
    // await objectCategories();
    // await initMunicipalArea();
    // await initObjects();
    // await initDistanceToNN();
    // await AppService.importObjectFromFile();
    await syncTranslatedFields();
}

// format=PNG32
// &bbox=4871178.938557712,7635141.881349688,4872401.931010275,7636364.873802251
// &bboxSR=102100
// &imageSR=102100
// &size=1024%2C1024
// &transparent=true
// &f=image

// format=PNG32
// &bbox=4882185.870630778,7621688.964371494,4891969.810251281,7631472.903991999
// &bboxSR=102100
// &imageSR=102100
// &transparent=true
// &size=256%2C256
// &f=image
