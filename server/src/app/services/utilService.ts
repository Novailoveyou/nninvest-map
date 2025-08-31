import * as core from 'express-serve-static-core';
import * as mongoose from 'mongoose';
import globalConfig from '../../config/globalConfig';
import ERROR_TYPE from '../enums/errorType';
const ERROR_CODE: number = 400;

interface SortArrayInterface<T> {
    [index: string]: string | T[] | undefined | null;
    child?: T[] | null;
}

interface QueryParamsInterface {
    [index: string]: string | undefined;
    _id?: string;
    id?: string;
}
class UtilService {
    /**
     * Прогоняем массив, чтобы все элементы преобразовать в dto соответствующей функцией и в конце вызвать колбэк
     * @param {*} array
     * @param {*} model
     * @param {*} callback
     */
    static convertToDTOWithCallback<T, L>(array: L | L[], dtoFunc: (entity: L) => (T | Promise<T>)): Promise<T | T[]> {
        return new Promise((resolve, reject) => {
            let items: T[] = [];
            let length: number = 0;
            let isNotArray: boolean = false;
            let fullArray: L[] = [];
            if (!!array && !(array instanceof Array)) {
                fullArray = [array];
                isNotArray = true;
            }
            if (!!array && !!(array instanceof Array)) {
                fullArray = array;
            }
            if (!fullArray.length) {
                return resolve(items);
            }
            fullArray.map((item: L, index: number) => {
                let promise: T | Promise<T> = dtoFunc(item);
                if (promise instanceof Promise) {
                    promise
                        .then((dto: T) => {
                            items[index] = dto;
                            length++;
                            if (length === fullArray.length) {
                                resolve(isNotArray ? items[0] : items);
                            }
                        });
                } else {
                    items[index] = promise;
                    length++;
                    if (length === fullArray.length) {
                        resolve(isNotArray ? items[0] : items);
                    }
                }
            });
        });
    }

    /**
     * Получить сущности по айдишникам
     * @param {*} ids
     */
    static getEntityByIds<T, L>(ids: string[] | null, model: mongoose.Model<mongoose.Document>, dto: (entity: L) => (T | Promise<T>), isCustomId: boolean = false): Promise<T[]> {
        return new Promise((resolve, reject) => {
            if (!ids || !ids.length) {
                return resolve([]);
            }
            let queryParams: QueryParamsInterface[] = [];
            let field: string = isCustomId ? 'id' : '_id';
            ids.forEach((id: string) => {
                let params: QueryParamsInterface = {};
                params[field as string] = id;
                queryParams.push(params);
            });
            let query: mongoose.DocumentQuery<mongoose.Document[], mongoose.Document> = model.find();
            if (queryParams.length) {
                query = query.or(queryParams);
            }
            query.exec((err: any, result: L[]) => {
                if (err) {
                    return reject(err);
                }
                UtilService.convertToDTOWithCallback<T, L>(result, dto)
                    .then((items: T[]) => resolve(items));
            });
        });
    }

    /**
     * Отсортировать рекурсивно массив объектов, по заданому полю
     * @param {*} array
     * @param {*} field
     */
    static sortByField<T extends SortArrayInterface<T>>(array: T[], field: string) {
        array.map((item: T) => {
            if (item.child && item.child.length) {
                item.child = UtilService.sortByField(item.child, field);
            }
            return item;
        });
        return array.sort((a, b) => {
            const objField: string = field;
            const aField: string | T[] | undefined | null = a[objField];
            const bField: string | T[] | undefined | null = b[objField];
            if (!aField || !bField) {
                return 0;
            }
            if (aField > bField) {
                return 1;
            }
            if (aField < bField) {
                return -1;
            }
            return 0;
        });
    }

    /**
     * Приведём строку из файла csv в нужный нам вид
     * @param {*} str
     */
    static parseStringFromCSV(str: string | null): (string | null) {
        if (!str) {
            return str;
        }
        return globalConfig.getItemOrNull(str ? str.replace(/\?/g, '"') : str);
    }

    /**
     * Отправить ошибку на фронт
     * @param {*} res
     * @param {*} error
     */
    static sendError(res: core.Response, error: any = null, errorType: string | null = null): core.Response {
        if (errorType && ERROR_TYPE.enum[errorType as string]) {
            let err = ERROR_TYPE.enum[errorType as string];
            return res.status(ERROR_CODE)
                      .send({
                          code: err.code,
                          error_description: err.title,
                      });
        }
        return res.status(ERROR_CODE)
                  .send(error);
    }

    /**
     * Вытащить из запроса параметр, который должен быть массивом
     * @param {*} req
     * @param {*} field
     */
    static getArrayParamsFromRequest(req: core.Request, field: string, availableEmpty: boolean = false): (string[] | null | undefined) {
        let param: any[] | null | undefined | string[] = req.query[field as string];
        if (availableEmpty && !param) {
            return param;
        }
        if (!param) {
            param = [];
        }
        if (!(param instanceof Array)) {
            param = [param];
        }
        return param;
    }
}

export default UtilService;
