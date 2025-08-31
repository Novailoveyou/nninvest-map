import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ICategoryDocument } from '@types';
import { LANGUAGE_MAP } from '../dictionaries';

const categorySchema = new Schema<ICategoryDocument>({
  _id: {
    type: String,
    default: v4,
  },
  name: {
    [`${LANGUAGE_MAP.RUSSIAN}`]: String,
    [`${LANGUAGE_MAP.ENGLISH}`]: String,
    [`${LANGUAGE_MAP.JAPANESE}`]: String,
    [`${LANGUAGE_MAP.CHINESE}`]: String,
    [`${LANGUAGE_MAP.KOREAN}`]: String,
  },
  color: String,
  parentId: String,
  type: String,
  category: String,
  createDate: {
    type: Date,
    default: Date.now,
  },
  isDefault: Boolean,
  status: String,
});

categorySchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const CategoryModel: Model<ICategoryDocument> =
  mongoose.model<ICategoryDocument>('Category', categorySchema);

export { CategoryModel };
