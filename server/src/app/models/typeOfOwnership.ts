import { TypeOfOwnershipInterface, TypeOfOwnershipDTOInterface } from './../global/interface/typeOfOwnership';
import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';

class TypeOfOwnership {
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
        created: {
            type: Date,
            default: Date.now,
        },
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('TypeofOwnership', TypeOfOwnership.schema);

    static dto(entity: TypeOfOwnershipInterface): (TypeOfOwnershipDTOInterface | Promise<TypeOfOwnershipDTOInterface>) {
        let dto: TypeOfOwnershipDTOInterface = {
            id: entity.id,
            title: entity.title,
            created: entity.created || 0,
        };
        return dto;
    }
}

export default TypeOfOwnership;
