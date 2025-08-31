import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { ITypeOfOwnershipDocument } from '@app-types';
import { LANGUAGE_MAP } from '@constants';

const typeOfOwnershipSchema = new Schema<ITypeOfOwnershipDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: {
    RUSSIAN: { type: String, default: '' },
    ENGLISH: { type: String, default: '' },
    JAPANESE: { type: String, default: '' },
    CHINESE: { type: String, default: '' },
    KOREAN: { type: String, default: '' },
  },
  created: {
    type: Date,
    default: Date.now,
  },
});

typeOfOwnershipSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const TypeOfOwnershipModel: Model<ITypeOfOwnershipDocument> =
  mongoose.model<ITypeOfOwnershipDocument>(
    'TypeofOwnership',
    typeOfOwnershipSchema,
  );

export { TypeOfOwnershipModel };
