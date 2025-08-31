import * as parse from 'csv-parse';
import * as fs from 'fs';
import globalConfig from '../../config/globalConfig';
import BaseStatusClass from '../enums/baseStatus';
import { StateObjectInterface } from '../global/interface/stateObject';
import StateObject from '../models/stateObject';

class StateObjectService {
    /**
     * Инициализируем таблицу состояний объектов
     */
    static initStateObject() {
        return new Promise((resolve, reject) => {
            StateObject.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }
                let stateObjects: StateObjectInterface[] = [];
                let url: string = 'data/stateObject.csv';
                let parser = parse({ delimiter: ';' }, (er: any, data: any) => {
                    data.forEach((item: any) => {
                        const id = globalConfig.getItemOrNull(item[0]);
                        const title = globalConfig.getItemOrNull(item[1]);
                        stateObjects.push(Object.assign(new StateObject.model(), {
                            _id: id ? id : '',
                            title: {
                                RUSSIAN: title ? title : '',
                                ENGLISH: '',
                                JAPANESE: '',
                                CHINESE: '',
                                KOREAN: '',
                            },
                            status: BaseStatusClass.enum.ACTIVE,
                        }));
                    });
                    stateObjects.forEach((item: StateObjectInterface, index: number) => item.save((error: any) => {
                        if (error) {
                            return reject(error);
                        }
                        if (index === stateObjects.length - 1) {
                            return resolve(true);
                        }
                    }));
                });
                fs.createReadStream(url)
                  .pipe(parser);
            });
        });
    }
}

export default StateObjectService;
