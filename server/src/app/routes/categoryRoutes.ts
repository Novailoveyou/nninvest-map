import * as core from 'express-serve-static-core';
import BaseStatusClass from '../enums/baseStatus';
import ERROR_TYPE from '../enums/errorType';
import LanguageEntityClass from '../enums/language';
import STATUS_OBJECT from '../enums/statusObject';
import { CategoryDTOInterface, CategoryInterface } from '../global/interface/category';
import { LanguageEntityInterface } from '../global/interface/language';
import { ObjectEntityInterface, ObjectEntityObjectDTOInterface, ObjectEntityPropertyDTOInterface, ObjectEntitySiteDTOInterface } from '../global/interface/objectEntity';
import Category from '../models/category';
import ObjectEntity from '../models/objectEntity';
import AuthService from '../services/authService';
import CategoryService from '../services/categoryService';
import UtilService from '../services/utilService';
import { UserInterface } from './../global/interface/user';
import TypeOfOwnership from '../models/typeOfOwnership';

const API_CATEGORY_SERVICE: string = '/api/category-service/';

function buildNewQuery(landCategory: string| null, params: any) {
    let query = {};

    const categoryIds = Object.keys(params);
    if (!categoryIds.length
        //&& !ids.length
        ) {
        return query;
    }

    query.$or = [{ type: { $nin: ["INVESTMENT_OBJECT", "PROPERTY"] }}]

    for(const categoryId of categoryIds) {
        const categoryParams = params[categoryId];
        // console.log("buildNewQuery -> categoryParams", categoryParams);
        
        let tempQuery = { category: categoryId, type: { $in: ["INVESTMENT_OBJECT", "PROPERTY"] } };

        if (landCategory) {
            tempQuery.landCategory = landCategory;
        }
        
        if (categoryParams.sumInvests != null || categoryParams.industry != null) {
            if(categoryParams.industry != null) {
                tempQuery.industry = {
                    $exists: true,
                    $eq: categoryParams.industry,
                }
            }

            if (categoryParams.sumInvests != null) {
                tempQuery.sumInvestments = {
                    $exists: true,
                    $gte: categoryParams.sumInvests.values[0],
                    $lte: categoryParams.sumInvests.values[1]
                }
            }
            if (categoryParams.additionalInvestment != null) {
                tempQuery.additionalInvestment = {
                    $exists: true,
                    $gte: categoryParams.additionalInvestment.values[0],
                    $lte: categoryParams.additionalInvestment.values[1]
                }
            }
        } else {
            if (categoryParams.typeOfOwnership !== 'TYPE_OF_OWNERSHIP' && categoryParams.typeOfOwnership != null) {
                // console.log("buildNewQuery -> categoryParams.typeOfOwnership", categoryParams.typeOfOwnership)
                tempQuery.typeOfOwnership = {
                    $exists: true,
                    $eq: categoryParams.typeOfOwnership
                }
            }
            if (categoryParams.type !== 'TYPE') {
                tempQuery.typeArea = {
                    $exists: true,
                    $eq: categoryParams.type
                }
            }
            tempQuery.area = {
                $exists: true,
                $gte: categoryParams.area.values[0],
                $lte: categoryParams.area.values[1]
            }
            tempQuery.distanceToNN = {
                $exists: true,
                $gte: categoryParams.distanceToNN.values[0],
                $lte: categoryParams.distanceToNN.values[1]
            }
        }

        query.$or.push(tempQuery);
    }
    // console.log('query', JSON.stringify(query, null, 2));
    return query;
}

export default (app: core.Express) => {
    /**
     * Получаем список объектов из запрашиваемых категорий
     * @param {*} app
     */
    app.post(`${API_CATEGORY_SERVICE}objects`, async (req: core.Request, res: core.Response) => {
        // let ids = req.body.ids;
        
        // if (!ids) {
        //     ids = [];
        // }
        //console.time("obects");
        //console.time("obectsMap");
        let params = req.body.params;
        if(!params) {
            params = {};
        }

        let categories = await Category.model.find({ status: BaseStatusClass.enum.ACTIVE })
        let categoriesMap: any = {};
        for (const category of categories) {
            categoriesMap[category._id] = Category.minDto(category as CategoryInterface);
        }

        // console.log('=========================');
        let municipalArea = req.body.municipalArea;
        let landCategoryReq = req.body.landCategory;
        let isInvestSupport = req.body.isInvestSupport;
        let excludeTypes = req.body.excludeTypes;
        let layer = req.body.layer;
        let categoryParam = req.body.category;
        
        // Если нет родителя или он есть и активен.
        let categoryFilter = categories.filter(item => !item.parentId || !!categoriesMap[item.parentId]);
        if (categoryParam) {
            categoryFilter = categoryFilter.filter(n => n._id === categoryParam || n.parentId === categoryParam)
        }
        //console.log(categoryFilter)
        if (categoryFilter.length === 0) {
            res.send({
                items: [],
                totalCount: 0,
            })
        }
        let tempQuery = { status: STATUS_OBJECT.enum.ACTIVE, category: { $in: categoryFilter.map(n => n._id) }, coords: { $exists: true, $ne: [] } };

        if (municipalArea) {
            tempQuery.municipalArea = municipalArea;
        }
    
        if (!isInvestSupport) {
            tempQuery.isInvestSupport =  { $ne: true } ;
        }

        if (Array.isArray(excludeTypes)) {
            tempQuery.type = { $nin: excludeTypes };
        }
    
        if (Array.isArray(layer)) {
            if (layer.length === 0) {
                tempQuery.layer = { $in: [null, undefined, ""]} ;
            } else {
                tempQuery.layer = { $in: layer };
            }
        }
        //console.log(tempQuery)
        //console.time("obectsFind");
        let query = ObjectEntity.model.aggregate([
            {
                $match: tempQuery
            },
            {
                $match: buildNewQuery(landCategoryReq, params)
            },
            {
                $group: { 
                    _id: "$coords",
                    id: { $first: "$_id" },
                    category: { $first: "$category" },
                    type: { $first: "$type" },
                    title: { $first: "$title" },
                    weight: { $first: "$weight" },
                    visualType: { $first: "$visualType" },
                    coords: { $first: "$coords" },
                    color: { $first: "$color" },
                    municipalArea: { $first: "$municipalArea" },
                }
            },
        ])
        //let query = ObjectEntity.model.find(tempQuery, { category: 1, type: 1, title: 1, visualType: 1, weight: 1, coords: 1, color: 1, municipalArea: 1 }).find(buildNewQuery(landCategoryReq, params)).distinct('title').lean();
        //console.warn(query);

        query.exec((err: any, result: ObjectEntityInterface[]) => {
            if (err) {
                res.send(false);
                return;
            }
            //console.log(result.map(n => n.counts).filter(n => n.length > 1))
            //console.timeEnd("obectsFind");
            //console.timeEnd("obects");
            res.send({
                items: result
                .map(entity => ({
                    id: entity.id,
                    type: entity.type,
                    category: entity.category ? categoriesMap[entity.category] : entity.category,
                    title: entity.title,
                    visualType: entity.visualType,
                    color: entity.color,
                    weight: entity.weight,
                    coords: entity.coords,
                    municipalArea: entity.municipalArea,
                    // const dtoResult = ObjectEntity.dto(item, true);
                    // dtoResult.typeOfOwnership = item.typeOfOwnership ? typeOfOwnershipsMap[item.typeOfOwnership] : item.typeOfOwnership;
                    // dtoResult.category = item.category ? categoriesMap[item.category] : item.category;
                    // return dtoResult;
                })),
                totalCount: result.length,
            });
            //console.timeEnd("obectsMap");
            // UtilService.convertToDTOWithCallback<ObjectEntityObjectDTOInterface | ObjectEntitySiteDTOInterface | ObjectEntityPropertyDTOInterface, ObjectEntityInterface>(result, ObjectEntity.dto)
            //     .then((items: ObjectEntityObjectDTOInterface[] | ObjectEntitySiteDTOInterface[] | ObjectEntityPropertyDTOInterface[]) => {
            //         res.send({
            //             items: items.map(item => {
            //                 item.typeOfOwnership = typeOfOwnershipsMap[item.typeOfOwnership] ? typeOfOwnershipsMap[item.typeOfOwnership] : item.typeOfOwnership;
            //                 return item;
            //             }),
            //             totalCount: items.length,
            //         });
            //     });
        });
    });

    /**
     * Получаем список групп категорий
     * @param {*} app
     */
    app.get(`${API_CATEGORY_SERVICE}category-groups/list`, (req: core.Request, res: core.Response) => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number | null = req.query.pageNo;
        let language: string = req.query.language;
        let showRemove: boolean | null = req.query.showRemove;
        if (pageSize === null || !pageNo || !language) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: any = { parentId: null };
        if (showRemove) {
            params.status = BaseStatusClass.enum.DELETE;
        }
        Category.model.aggregate([
            {
                $match: params,
            },
            {
                $sort: {
                    [`name.${language}`]: 1
                }
            },
            {
                $lookup: {
                  from: 'categories',
                  localField: '_id', 
                  foreignField: 'parentId',
                  as: 'child',
                }
            },
            {
                $facet: {
                  items: [
                    {
                      $skip: pageNo * pageSize
                    },
                    {
                      $limit: pageSize
                    }
                  ],
                  totalCount: [
                    {
                      $count: "count"
                    }
                  ]
                }
            },
            {
                $unwind: "$totalCount"
            }
        ]).exec((err: any, result) => {
            if (err) {
                UtilService.sendError(res, err);
                return;
            }
            if (Array.isArray(result) && result.length > 0) {
                res.send({
                    items: result[0].items.map(n => {
                        n.id = n._id;
                        n.fullName = n.fullName || n.name;
                        n.objectsCount = 1;
                        n.child = n.child.map(m => {
                                m.id = m._id;
                                m.fullName = m.fullName || m.name;
                                m.objectsCount = 1;
                                return m;
                            });
                        return n;
                    }),
                    totalCount: result[0].totalCount.count
                })
            } else {
                res.send({
                    items: [],
                    totalCount: 0
                })
            }
        })
    });

    app.post(`${API_CATEGORY_SERVICE}categories-child-by-parent-id`, async (req: core.Request, res: core.Response) => {
        let { parentId } = req.body;
        const categories = await Category.model.find({ parentId: parentId }).lean();

        return res.json(categories.map(category => category._id));
    });

    app.get(`${API_CATEGORY_SERVICE}categories`, (req: core.Request, res: core.Response) => {
        Category.model.find({ parentId: { $ne: null } }).lean()
            .exec((err: any, result: CategoryInterface[]) => {
                if (err) {
                    UtilService.sendError(res, err);
                    return;
                }
                UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(result, Category.minDto)
                    .then((items: CategoryDTOInterface[]) => {
                        return res.send(items);
                    });
            });
    });

    /**
     * Получаем список категорий
     * @param {*} app
     */
    app.get(`${API_CATEGORY_SERVICE}categories/list`, (req: core.Request, res: core.Response) => {
        let pageSize: number | null = req.query.pageSize ? parseInt(req.query.pageSize, 10) : null;
        let pageNo: number = req.query.pageNo;
        let language: string = req.query.language;
        let showRemove: boolean | null = req.query.showRemove;
        let categoryGroupId: string | null = req.query.categoryGroupId;
        if (pageSize === null || !pageNo || !language) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let params: any = { parentId: { $ne: null } };
        if (categoryGroupId) {
            params.parentId = categoryGroupId;
        }
        if (showRemove) {
            params.status = BaseStatusClass.enum.DELETE;
        }
        Category.model.find(params)
            .limit(pageSize)
            .skip(pageSize * pageNo)
            .sort({ parentId: 1, [`name.${language}`]: 1 })
            .lean()
            .exec((err: any, category: CategoryInterface[]) => {
                Category.model.count(params)
                    .exec((error: any, count: number) => {
                        if (error) {
                            UtilService.sendError(res, error);
                            return;
                        }
                        return UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(category, Category.minDto)
                            .then((items: CategoryDTOInterface[]) => {
                                res.send({
                                    items,
                                    totalCount: count,
                                });
                            });
                    });
            });
    });

    /**
     * Создать категорию
     */
    app.post(`${API_CATEGORY_SERVICE}categories/create`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let name: LanguageEntityInterface | null = req.body.name;
        let parentId: string | null = req.body.parentId;
        let type: string | null = req.body.type;
        let category: string | null = req.body.category;
        let color: string | null = req.body.color;
        if (!name || !name[LanguageEntityClass.DEFAULT_LANGUAGE] || !type) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        let categoryObject: CategoryInterface = Object.assign(new Category.model(), {
            name,
            parentId,
            type,
            category,
            color,
            status: BaseStatusClass.enum.ACTIVE,
        });
        categoryObject.save((err: any, roleGroup: CategoryInterface) => {
            if (err) {
                return UtilService.sendError(res, err);
            }
            return UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(roleGroup, Category.minDto)
                .then((item: CategoryDTOInterface) => res.send(item));
        });
    }));

    /**
     * Редактировать категорию
     */
    app.post(`${API_CATEGORY_SERVICE}category/:id/update`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let name: LanguageEntityInterface | null = req.body.name;
        let parentId: string | null = req.body.parentId;
        let type: string | null = req.body.type;
        let categoryBody: string | null = req.body.category;
        let status: string | null = req.body.status;
        let color: string | null = req.body.color;
        if (!name || !name[LanguageEntityClass.DEFAULT_LANGUAGE] || !type) {
            UtilService.sendError(res, null, ERROR_TYPE.enum.REQUIRED_EMPTY.value);
            return;
        }
        Category.model.findById(id)
                            .exec((err: any, category: CategoryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }
                                if (!category) {
                                    UtilService.sendError(res, { error_description: 'Категория не найдена' });
                                    return;
                                }
                                if (name) {
                                    category.name = name;
                                }
                                if (status) {
                                    category.status = status;
                                }
                                if (parentId) {
                                    category.parentId = parentId;
                                }
                                if (type) {
                                    category.type = type;
                                }
                                if (category) {
                                    category.category = categoryBody;
                                }
                                if (color) {
                                    category.color = color;
                                }
                                category.save((error: any, roleGroup: CategoryInterface) => {
                                    if (error) {
                                        return UtilService.sendError(res, error);
                                    }
                                    return UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(roleGroup, Category.minDto)
                                        .then((item: CategoryDTOInterface) => res.send(item));
                                });
                            });
    }));

    /**
     * Получить категорию
     */
    app.get(`${API_CATEGORY_SERVICE}category/:id`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        let params = {
            _id: id,
        };
        Category.model.find(params).lean()
            .exec((err: any, categories: CategoryInterface[]) => {
                if (err) {
                    return UtilService.sendError(res, err);
                }
                if (!categories || !categories.length) {
                    return UtilService.sendError(res, null, ERROR_TYPE.enum.RESULT_EMPTY.value);
                }
                return UtilService.convertToDTOWithCallback<CategoryDTOInterface, CategoryInterface>(categories[0], Category.minDto)
                    .then((item: CategoryDTOInterface) => res.send(item));
            });
    }));

    /**
     * Удалить категорию
     */
    app.post(`${API_CATEGORY_SERVICE}category/:id/remove`, (rq, rs) => AuthService.checkAuth(rq, rs, (user: UserInterface, req: core.Request, res: core.Response): void => {
        let id: string = req.params.id;
        Category.model.findById(id)
                            .exec((err: any, category: CategoryInterface) => {
                                if (err) {
                                    UtilService.sendError(res, err);
                                    return;
                                }

                                let validation = {
                                    childCategory: {
                                        end: false,
                                        valid: true,
                                        errorText: 'Невозможно удалить группу категорий, в которой есть категории',
                                    },
                                    childObject: {
                                        end: false,
                                        valid: true,
                                        errorText: 'Невозможно удалить категорию, в которой содержатся объекты',
                                    },
                                };

                                /**
                                 * Если удаляем группу категорий, то проверяем, есть ли у неё дочерние категории
                                 */
                                if (!category.parentId) {
                                    Category.model.find({ parentId: category._id.toString() })
                                        .then((categories: CategoryInterface[]) => {
                                            validation.childCategory.end = true;
                                            validation.childCategory.valid = !(categories && categories.length);
                                            CategoryService.checkValidationRemoveCategory(validation, res, category);
                                        });
                                } else {
                                    validation.childCategory.end = true;
                                    CategoryService.checkValidationRemoveCategory(validation, res, category);
                                }
                                /**
                                 * Если удаляем категорию, то проверяем, есть ли в ней объекты
                                 */
                                ObjectEntity.model.find({ category: category._id.toString() })
                                    .then((objects: ObjectEntityInterface[]) => {
                                        validation.childObject.end = true;
                                        validation.childObject.valid = !(objects && objects.length);
                                        CategoryService.checkValidationRemoveCategory(validation, res, category);
                                    });
                            });
    }));
};
