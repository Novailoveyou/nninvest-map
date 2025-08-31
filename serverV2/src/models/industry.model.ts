import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IIndustryDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const industrySchema = new Schema<IIndustryDocument>({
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

const IndustryModel: Model<IIndustryDocument> =
  mongoose.model<IIndustryDocument>('Industry', industrySchema);

export { IndustryModel };
