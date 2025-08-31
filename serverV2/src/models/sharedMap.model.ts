import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ISharedMapDocument } from '@app-types';

const sharedMapSchema = new Schema<ISharedMapDocument>({
  _id: {
    type: String,
    default: v4,
  },
  zoom: Number,
  lat: Number,
  lng: Number,
  categories: [String],
  region: Boolean,
  selectBaseLayer: String,
  selectLayer: [String],
});

const SharedMapModel: Model<ISharedMapDocument> =
  mongoose.model<ISharedMapDocument>('SharedMap', sharedMapSchema);

export { SharedMapModel };
