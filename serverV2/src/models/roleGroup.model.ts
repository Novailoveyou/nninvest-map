import mongoose, { Schema, Model } from 'mongoose';
import { IRoleGroupDocument } from '@app-types';
import { v4 } from 'uuid';

const roleGroupSchema = new Schema<IRoleGroupDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: String,
  categoryIds: {
    type: [String],
    default: [],
    required: true,
  },
  createDate: {
    type: Date,
    default: Date.now,
  },
});

roleGroupSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const RoleGroupModel: Model<IRoleGroupDocument> = mongoose.model(
  'RoleGroup',
  roleGroupSchema,
);

export { RoleGroupModel };
