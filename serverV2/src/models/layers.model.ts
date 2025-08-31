import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ILayersDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const layersSchema = new Schema<ILayersDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: {
    type: Map,
    of: String,
    default: {},
  },
  availableLanguages: {
    type: Map,
    of: Boolean,
    default: {},
  },
  url: String,
  status: String,
  layers: Array,
  format: String,
  version: String,
  srs: String,
  type: String,
});

layersSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    return obj;
  },
});

const LayersModel: Model<ILayersDocument> = mongoose.model<ILayersDocument>(
  'Layers',
  layersSchema,
);

export { LayersModel };
