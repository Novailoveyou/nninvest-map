//Вид права владения землей.
import { LandTenureDTOInterface, LandTenureInterface } from './../global/interface/landTenure';
import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';

class LandTenureClass {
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

    static model: mongoose.Model<mongoose.Document> = mongoose.model('LandTenure', LandTenureClass.schema);

    static dto(entity: LandTenureInterface): (LandTenureDTOInterface | Promise<LandTenureDTOInterface>) {
        let dto: LandTenureDTOInterface = {
            id: entity.id,
            title: entity.title,
            created: entity.created || 0,
        };
        return dto;
    }
}

export default LandTenureClass;
