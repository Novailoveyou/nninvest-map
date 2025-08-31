import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IMunicipalAreaDocument } from '@app-types/municipalAreaInterface';
import { LANGUAGE_MAP } from '@constants';

const municipalAreaSchema = new Schema<IMunicipalAreaDocument>({
  _id: {
    type: String,
    default: v4,
  },
  title: {
    type: Map,
    of: String,
    default: {},
  },
  areaContacts: [
    {
      name: {
        type: Map,
        of: String,
        default: {},
      },
      photo: {
        type: String,
        default: '',
      },
      phone: {
        type: String,
        default: '',
      },
      email: {
        type: String,
        default: '',
      },
      post: {
        [`${LANGUAGE_MAP.RUSSIAN}`]: String,
        [`${LANGUAGE_MAP.ENGLISH}`]: String,
        [`${LANGUAGE_MAP.JAPANESE}`]: String,
        [`${LANGUAGE_MAP.CHINESE}`]: String,
        [`${LANGUAGE_MAP.KOREAN}`]: String,
      },
    },
  ],
  created: {
    type: Date,
    default: Date.now,
  },
});

municipalAreaSchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const MunicipalAreaModel: Model<IMunicipalAreaDocument> =
  mongoose.model<IMunicipalAreaDocument>('MunicipalArea', municipalAreaSchema);

export { MunicipalAreaModel };
