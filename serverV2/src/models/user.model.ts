import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IUserDocument } from '@app-types';

const userSchema = new Schema<IUserDocument>({
  _id: {
    type: String,
    default: v4,
  },
  username: {
    type: String,
    unique: true,
    required: true,
  },
  hashedPassword: {
    type: String,
    required: true,
  },
  salt: {
    type: String,
    required: true,
  },
  created: {
    type: Date,
    default: Date.now,
  },
  role: {
    type: String,
    required: true,
  },
  roleGroup: {
    type: [String], // массив идентификаторов (string)
    default: [],
  },
  firstName: String,
  secondName: String,
  middleName: String,
  email: String,
  phone: String,
  status: String,
  isInvestAuthorized: {
    type: Boolean,
    default: false,
  },
  municipalArea: {
    type: String,
    default: null,
  },
});

userSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.hashedPassword;
    delete obj.salt;
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const UserModel: Model<IUserDocument> = mongoose.model<IUserDocument>(
  'User',
  userSchema,
);

export { UserModel };
