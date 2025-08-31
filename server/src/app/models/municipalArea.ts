import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';
import { MunicipalAreaDTOInterface, MunicipalAreaInterface } from './../global/interface/municipalAreaInterface';

class MunicipalAreaClass {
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
        areaContacts: [
            {
                name: {
                    [`${LanguageEntityClass.enum.RUSSIAN}`]: String,
                    [`${LanguageEntityClass.enum.ENGLISH}`]: String,
                    [`${LanguageEntityClass.enum.JAPANESE}`]: String,
                    [`${LanguageEntityClass.enum.CHINESE}`]: String,
                    [`${LanguageEntityClass.enum.KOREAN}`]: String,
                },
                photo: {
                    type: String,
                    default: ''
                },
                phone: {
                    type: String,
                    default: ''
                },
                email: {
                    type: String,
                    default: ''
                },
                post: {
                    [`${LanguageEntityClass.enum.RUSSIAN}`]: String,
                    [`${LanguageEntityClass.enum.ENGLISH}`]: String,
                    [`${LanguageEntityClass.enum.JAPANESE}`]: String,
                    [`${LanguageEntityClass.enum.CHINESE}`]: String,
                    [`${LanguageEntityClass.enum.KOREAN}`]: String,
                },
            }
        ],
        created: {
            type: Date,
            default: Date.now,
        },
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('MunicipalArea', MunicipalAreaClass.schema);

    static dto(entity: MunicipalAreaInterface): (MunicipalAreaDTOInterface | Promise<MunicipalAreaDTOInterface>) {
        let dto: MunicipalAreaDTOInterface = {
            id: entity._id || entity.id,
            title: entity.title,
            areaContacts: entity.areaContacts,
            created: entity.created || 0,
        };
        return dto;
    }
}

export default MunicipalAreaClass;
