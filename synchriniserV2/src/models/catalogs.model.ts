import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ICatalogsAttributeDocument } from '@types';

const catalogsSchema = new Schema<ICatalogsAttributeDocument>({
  _id: {
    type: String,
    default: v4,
  },
  catalogId: {
    type: Number,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    default: '',
  },
  techName: {
    type: String,
    default: '',
  },
  fields: {
    type: Map,
    of: Schema.Types.Mixed, // allows string or number values
    default: {},
  },
});

catalogsSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    return obj;
  },
});

const CatalogsModel: Model<ICatalogsAttributeDocument> =
  mongoose.model<ICatalogsAttributeDocument>('Catalog', catalogsSchema);

export { CatalogsModel };
