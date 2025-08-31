import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IObjectLayerDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const objectLayerSchema = new Schema<IObjectLayerDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: {
    type: Map,
    of: String,
    default: {},
  },
  created: {
    type: Date,
    default: Date.now,
  },
});

objectLayerSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const ObjectLayerModel: Model<IObjectLayerDocument> =
  mongoose.model<IObjectLayerDocument>('ObjectLayer', objectLayerSchema);

export { ObjectLayerModel };
