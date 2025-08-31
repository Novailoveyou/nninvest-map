import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import { RefreshTokenInterface } from '../global/interface/refreshToken';

class RefreshTokenClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        userId: {
            type: String,
            required: true,
        },
        token: {
            type: String,
            unique: true,
            required: true,
        },
        created: {
            type: Date,
            default: Date.now,
        },
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('RefreshToken', RefreshTokenClass.schema);

    static dto(entity: RefreshTokenInterface): RefreshTokenInterface {
        return entity;
    }
}

export default RefreshTokenClass;
