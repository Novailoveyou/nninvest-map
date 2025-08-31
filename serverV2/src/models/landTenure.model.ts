import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ILandTenureDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const landTenureSchema = new Schema<ILandTenureDocument>({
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

const LandTenureModel: Model<ILandTenureDocument> =
  mongoose.model<ILandTenureDocument>('LandTenure', landTenureSchema);

export { LandTenureModel };
