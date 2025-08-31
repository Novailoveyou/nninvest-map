import * as parse from 'csv-parse';
import * as core from 'express-serve-static-core';
import * as fs from 'fs';
import globalConfig from '../../config/globalConfig';
import BaseStatusClass from '../enums/baseStatus';
import { CategoryDTOInterface, CategoryInterface } from '../global/interface/category';
import Category from '../models/category';
import ObjectEntity from '../models/objectEntity';
import UtilService from '../services/utilService';
import { ObjectEntityInterface } from './../global/interface/objectEntity';

class CategoryService {
    /**
     * Инициализируем таблицу категорий
     */
    static initCategory = () => {
        return new Promise((resolve, reject) => {
            Category.model.remove({ isDefault: true }, (err: any) => {
                if (err) {
                    return reject(err);
                }

                let categories: CategoryInterface[] = [];

                let url: string = 'data/category.csv';
                const two: number = 2;
                const three: number = 3;
                const four: number = 4;
                let parser = parse({ delimiter: ';' }, (er: any, data: any) => {
                    data.forEach((item: any) => {
                        categories.push(Object.assign(new Category.model(), {
                            isDefault: true,
                            _id: globalConfig.getItemOrNull(item[0]),
                            name: {
                                RUSSIAN: UtilService.parseStringFromCSV(globalConfig.getItemOrNull(item[1])) || '',
                                ENGLISH: '',
                                JAPANESE: '',
                                CHINESE: '',
                                KOREAN: '',
                            },
                            type: UtilService.parseStringFromCSV(globalConfig.getItemOrNull(item[two])),
                            parentId: UtilService.parseStringFromCSV(globalConfig.getItemOrNull(item[three])),
                            color: UtilService.parseStringFromCSV(globalConfig.getItemOrNull(item[four])),
                            status: BaseStatusClass.enum.ACTIVE,
                        }));
                    });
                    categories.forEach((item, index) => item.save((error: any) => {
                        if (error) {
                            return reject(error);
                        }
                        if (index === categories.length - 1) {
                            return resolve(true);
                        }
                    }));
                });
                fs.createReadStream(url)
                  .pipe(parser);
            });
        });
    }

    static initAppendCategories = async () => {
        const names = [
            {
                name:"Бизнес-инкубаторы",
                type:"CATEGORY_18",
                color: "#BD10E0",
                category: "BUSINESS_INCUBATORS",
            },
            {
                name: "Центры кластерного развития",
                type:"CATEGORY_92",
                color: "#50E3C2",
                category: "CLUSTER_DEVELOPMENT",
            },
            {
                name:"Объекты электроэнергии",
                type:"CATEGORY_51",
                color: "#4A90E2",
                category: "ELECTRICITY_OBJECT",
            },
            {
                name:"Железные дороги",
                type:"CATEGORY_56",
                color: "#4A90E2",
                category: "RAILWAY",
            },
            {
                name:"Транспортная инфраструктура",
                type:"CATEGORY_62",
                color: "#18BD83",
                category: "TRANSPORT_INFRASTRUCRURE",
            },
        ];
        try {
            for (let name of names) {
                const foundItem = await Category.model.find({ "name.RUSSIAN": name.name, parentId: null }).exec();
                if (foundItem.length === 0) {
                    const entity = Object.assign(new Category.model(), {
                        category: name.category,
                        name: {
                            RUSSIAN: name.name,
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        type: name.type,
                        color: name.color,
                        status: BaseStatusClass.enum.ACTIVE,
                    });
                    const response = await entity.save();

                    await Object.assign(new Category.model(), {
                        parentId: response._id,
                        name: {
                            RUSSIAN: name.name,
                            ENGLISH: '',
                            JAPANESE: '',
                            CHINESE: '',
                            KOREAN: '',
                        },
                        type: name.type,
                        color: name.color,
                        status: BaseStatusClass.enum.ACTIVE,
                    }).save();
                } else {
                    const childItem = await Category.model.find({ parentId: foundItem[0]._id }).exec();
                    if (childItem.length === 0) {
                        await Object.assign(new Category.model(), {
                            parentId: foundItem[0]._id,
                            name: {
                                RUSSIAN: name.name,
                                ENGLISH: '',
                                JAPANESE: '',
                                CHINESE: '',
                                KOREAN: '',
                            },
                            type: name.type,
                            color: name.color,
                            status: BaseStatusClass.enum.ACTIVE,
                        }).save();
                    }
                }
            }

            const updateNames = [
                {
                    name: "Инвестиционные площадки",
                    category: "PROPERTY"
                },
                {
                    name: "Инвестиционные проекты",
                    category: "INVESTMENT_OBJECT"
                },
                {
                    name: "Инженерная инфраструктура",
                    category: "ENGINEERING"
                },
                {
                    name: "ОЭЗ",
                    category: "SEZ"
                },
                {
                    name: "Полезные ископаемые",
                    category: "MINERAL"
                },
                {
                    name: "ТОСЭР",
                    category: "TASED"
                },
                {
                    name: "Тарифы",
                    category: "TARIFF"
                },
            ]
            for (let value of updateNames) {
                await Category.model.updateOne({ "name.RUSSIAN" : value.name, parentId: { $in: [null, undefined]} }, { category: value.category })
            }
        } catch(err) {
            Promise.reject(err);
        }
        return Promise.resolve(true);
    }

    /**
     * Получение массива подкатегорий из категории
     * @param {*} parent
     */
    static subCategoryByParent = (parent: CategoryDTOInterface): Promise<CategoryDTOInterface[]> => {
        return new Promise((resolve, reject) => {
            Category.model.find({ parentId: parent.id }, (err: any, subCategory: CategoryInterface[]) => {
                if (err) {
                    return reject(err);
                }
                if (!subCategory || !subCategory.length) {
                    return resolve([]);
                }
                let changeSubCategory: CategoryInterface[] = subCategory.map((item: CategoryInterface) => {
                    item.fullName = {};
                    item.fullName.RUSSIAN = `${parent.fullName ? parent.fullName.RUSSIAN : parent.name.RUSSIAN} - ${item.name.RUSSIAN}`;
                    item.fullName.ENGLISH = `${parent.fullName ? parent.fullName.ENGLISH : parent.name.ENGLISH} - ${item.name.ENGLISH}`;
                    item.fullName.JAPANESE = `${parent.fullName ? parent.fullName.JAPANESE : parent.name.JAPANESE} - ${item.name.JAPANESE}`;
                    item.fullName.KOREAN = `${parent.fullName ? parent.fullName.KOREAN : parent.name.KOREAN} - ${item.name.KOREAN}`;
                    item.fullName.CHINESE = `${parent.fullName ? parent.fullName.CHINESE : parent.name.CHINESE} - ${item.name.CHINESE}`;
                    return item;
                });
                UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(changeSubCategory, Category.dto)
                    .then((items: CategoryDTOInterface[]) => resolve(items));
            });
        });
    }

    static checkValidationRemoveCategory(validationObject: any, res: core.Response, category: CategoryInterface) {
        let valid = true;
        let end = true;
        let error = '';
        Object.values(validationObject)
              .forEach((item: any) => {
                  if (!item.end) {
                      end = false;
                  }
                  if (!item.valid) {
                      valid = false;
                      error = item.errorText;
                  }
              });
        if (!end) {
            return;
        }
        if (valid) {
            if (!category) { return; }
            return category.remove((err: any) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                return res.send(true);
            });
        }
        return UtilService.sendError(res, { error_description: error });
    }

    static getCategoryObjectsCount = (category: CategoryDTOInterface): Promise<number> => {
        return new Promise((resolve) => {
            let params: any = {
                category: category.id,
                status: BaseStatusClass.enum.ACTIVE,
            };
            ObjectEntity.model.find(params, (err: any, objects: ObjectEntityInterface[]) => {
                if (err) {
                    return resolve(0);
                }

                if (category.child && category.child.length) {
                    let childObjectsCountPromises: Array<Promise<number>> = [];
                    category.child.forEach(child => childObjectsCountPromises.push(CategoryService.getCategoryObjectsCount(child)));
                    return Promise.all(childObjectsCountPromises)
                        .then(results => results.reduce((prev: number, current: number) => prev + current, 0) + objects.length)
                        .then((totalCount: number) => {
                            resolve(totalCount);
                        });
                }

                return resolve(objects.length);
            });
        });
    }
}

export default CategoryService;
