import {
    LandCategoryDTOInterface,
    LandCategoryInterface,
} from './../global/interface/landCategory';
import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';

class LandCategoryClass {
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

    static model: mongoose.Model<mongoose.Document> = mongoose.model(
        'LandCategory',
        LandCategoryClass.schema
    );

    static dto(
        entity: LandCategoryInterface
    ): LandCategoryDTOInterface | Promise<LandCategoryDTOInterface> {
        let dto: LandCategoryDTOInterface = {
            id: entity.id,
            title: entity.title,
            created: entity.created || 0,
        };
        return dto;
    }
}

export default LandCategoryClass;
