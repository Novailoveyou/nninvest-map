import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IStateObjectDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const stateObjectSchema = new Schema<IStateObjectDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: {
    [`${LANGUAGE_MAP.RUSSIAN}`]: String,
    [`${LANGUAGE_MAP.ENGLISH}`]: String,
    [`${LANGUAGE_MAP.JAPANESE}`]: String,
    [`${LANGUAGE_MAP.CHINESE}`]: String,
    [`${LANGUAGE_MAP.KOREAN}`]: String,
  },
  status: String,
  createDate: {
    type: Date,
    default: Date.now,
  },
});

const StateObjectModel: Model<IStateObjectDocument> =
  mongoose.model<IStateObjectDocument>('StateObject', stateObjectSchema);

export { StateObjectModel };
