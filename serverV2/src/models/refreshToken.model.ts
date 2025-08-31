import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IRefreshTokenDocument } from '@app-types';

const refreshTokenSchema = new Schema<IRefreshTokenDocument>({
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

const RefreshTokenModel: Model<IRefreshTokenDocument> =
  mongoose.model<IRefreshTokenDocument>('RefreshToken', refreshTokenSchema);

export { RefreshTokenModel };
