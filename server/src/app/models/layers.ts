import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';
import {
    LayersDTOInterface,
    LayersInterface,
} from '../global/interface/layers';

class LayersClass {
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
        availableLanguages: {
            [`${LanguageEntityClass.enum.RUSSIAN}`]: Boolean,
            [`${LanguageEntityClass.enum.ENGLISH}`]: Boolean,
            [`${LanguageEntityClass.enum.JAPANESE}`]: Boolean,
            [`${LanguageEntityClass.enum.CHINESE}`]: Boolean,
            [`${LanguageEntityClass.enum.KOREAN}`]: Boolean,
        },
        url: String,
        status: String,
        layers: Array,
        format: String,
        version: String,
        srs: String,

        type: String
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model(
        'Layers',
        LayersClass.schema
    );

    static dto(entity: LayersInterface): LayersDTOInterface {
        let dto: LayersDTOInterface = {
            id: entity._id,
            title: entity.title,
            availableLanguages: entity.availableLanguages,
            url: entity.url,
            status: entity.status,
            layers: entity.layers,
            format: entity.format,
            version: entity.version,
            srs: entity.srs,

            type: entity.type ? entity.type : 'bbox',
        };
        return dto;
    }
}

export default LayersClass;
