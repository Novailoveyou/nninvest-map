import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import { AccessTokenInterface } from '../global/interface/accessToken';

class AccessTokenClass {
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

    static model: mongoose.Model<mongoose.Document> = mongoose.model('AccessToken', AccessTokenClass.schema);

    static dto(entity: AccessTokenInterface): AccessTokenInterface {
        return entity;
    }
}

export default AccessTokenClass;
