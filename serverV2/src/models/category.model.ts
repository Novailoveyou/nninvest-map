import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ICategoryDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const categorySchema = new Schema<ICategoryDocument>({
  _id: {
    type: String,
    default: v4,
  },
  name: {
    type: Map,
    of: String,
    default: {},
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
    obj.id = obj._id; // Добавляем поле id на основе _id
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const CategoryModel: Model<ICategoryDocument> =
  mongoose.model<ICategoryDocument>('Category', categorySchema);

export { CategoryModel };
