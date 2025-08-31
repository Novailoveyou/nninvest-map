import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import { SharedMapDTOInterface, SharedMapInterface } from '../global/interface/sharedMap';

class SharedMapClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        zoom: Number,
        lat: Number,
        lng: Number,
        categories: [String],
        region: Boolean,
        selectBaseLayer: String,
        selectLayer: [String],
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('SharedMap', SharedMapClass.schema);

    static dto(entity: SharedMapInterface): (SharedMapDTOInterface | Promise<SharedMapDTOInterface>) {
        let dto: SharedMapDTOInterface = {
            id: entity._id,
            zoom: entity.zoom,
            lat: entity.lat,
            lng: entity.lng,
            categories: entity.categories,
            selectLayer: entity.selectLayer,
            region: entity.region,
            selectBaseLayer: entity.selectBaseLayer,
        };
        return dto;
    }
}

export default SharedMapClass;
