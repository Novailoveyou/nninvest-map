import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ILandCategoryDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const landCategoryModel = new Schema<ILandCategoryDocument>({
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
  created: {
    type: Date,
    default: Date.now,
  },
});

const LandCategoryModel: Model<ILandCategoryDocument> =
  mongoose.model<ILandCategoryDocument>('LandCategory', landCategoryModel);

export { LandCategoryModel };
