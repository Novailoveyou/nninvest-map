import mongoose, { Model, Schema } from 'mongoose';
import { v4 } from 'uuid';
import { IAccessTokenDocument } from '@app-types';

const accessTokenSchema = new Schema<IAccessTokenDocument>({
  _id: {
    type: String,
    default: v4,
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

const AccessTokenModel: Model<IAccessTokenDocument> =
  mongoose.model<IAccessTokenDocument>('AccessToken', accessTokenSchema);

export { AccessTokenModel };
