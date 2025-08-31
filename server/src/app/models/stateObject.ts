import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';
import { StateObjectDTOInterface, StateObjectInterface } from '../global/interface/stateObject';

class StateObjectClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        title: {
            [`${LanguageEntityClass.enum.RUSSIAN}`]: String,
            [`${LanguageEntityClass.enum.ENGLISH}`]: String,
            [`${LanguageEntityClass.enum.JAPANESE}`]: String,
            [`${LanguageEntityClass.enum.CHINESE}`]: String,
            [`${LanguageEntityClass.enum.KOREAN}`]: String,
        },
        status: String,
        createDate: {
            type: Date,
            default: Date.now,
        },
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('StateObject', StateObjectClass.schema);

    static dto(entity: StateObjectInterface): (StateObjectDTOInterface | Promise<StateObjectDTOInterface>) {
        let dto: StateObjectDTOInterface = {
            id: entity._id,
            title: entity.title,
            status: entity.status,
        };
        return dto;
    }
}

export default StateObjectClass;
