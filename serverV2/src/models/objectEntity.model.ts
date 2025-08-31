import mongoose, { Schema, Model } from 'mongoose';
import { v4 } from 'uuid';
import { IObjectEntityDocument } from '@app-types';

const objectEntitySchema = new Schema<IObjectEntityDocument>({
  _id: {
    type: String,
    default: v4,
  },
  isDefault: Boolean,
  remoteId: String,
  type: String,
  category: String,
  stateObject: String,
  address: {
    type: Map,
    of: String,
    default: {},
  },
  title: {
    type: Map,
    of: String,
    default: {},
  },
  photo: String,
  photoComments: Array,
  visualType: String,
  color: String,
  weight: String,
  coords: Array,
  sumInvestments: Number,
  layer: String,
  isInvestSupport: Boolean,
  owner: {
    type: Map,
    of: String,
    default: {},
  },
  contact: {
    type: Map,
    of: String,
    default: {},
  },
  phone: {
    type: Map,
    of: String,
    default: {},
  },
  municipalArea: String,
  industry: String,
  landCategory: String,
  landTenure: String,
  typeOfOwnership: String,
  heating: Boolean,
  gas: Boolean,
  accessRoads: Boolean,
  separateEntry: Boolean,
  area: Number,
  status: String,
  cadastralNumber: {
    type: Map,
    of: String,
    default: {},
  },
  typeArea: String,
  distanceToNN: Number,
  privileges: {
    type: Map,
    of: String,
    default: {},
  },
  specialization: {
    type: Map,
    of: String,
    default: {},
  },
  manufacturedProducts: {
    type: Map,
    of: String,
    default: {},
  },
  workplacesCount: {
    type: Map,
    of: String,
    default: {},
  },
  freeAreas: {
    type: Map,
    of: String,
    default: {},
  },
  additionalInvestment: Number,
  residentsCount: {
    type: Map,
    of: String,
    default: {},
  },
  expandability: Boolean,
  cadastralCost: Number,
  rentCost: {
    type: Map,
    of: String,
    default: {},
  },
  hazardClass: {
    type: Map,
    of: String,
    default: {},
  },
  communicationAndInternet: {
    type: Map,
    of: String,
    default: {},
  },
  taxesField: {
    type: Map,
    of: String,
    default: {},
  },
  territorialZones: {
    type: Map,
    of: String,
    default: {},
  },
  restrictions: {
    type: Map,
    of: String,
    default: {},
  },
  specialPurpose: {
    type: Map,
    of: String,
    default: {},
  },
  provisionTerms: {
    type: Map,
    of: String,
    default: {},
  },
  distanceFromRoad: String,
  transportInfrastructureAvailability: {
    type: Map,
    of: String,
    default: {},
  },
  heatSupply: {
    type: Map,
    of: String,
    default: {},
  },
  gasSupply: {
    type: Map,
    of: String,
    default: {},
  },
  powerSupply: {
    type: Map,
    of: String,
    default: {},
  },
  waterSupply: {
    type: Map,
    of: String,
    default: {},
  },
  waterDisposal: {
    type: Map,
    of: String,
    default: {},
  },

  realEstateOnSite: {
    type: Map,
    of: String,
    default: {},
  },
  dopInfo: {
    type: Map,
    of: String,
    default: {},
  },
  createDate: {
    type: Date,
    default: Date.now,
  },
  site: {
    type: Map,
    of: String,
    default: {},
  },
  directionActivity: {
    type: Map,
    of: String,
    default: {},
  },
  taxes: [
    {
      name: {
        RUSSIAN: String,
        ENGLISH: String,
        JAPANESE: String,
        CHINESE: String,
        KOREAN: String,
      },
      value: {
        RUSSIAN: String,
        ENGLISH: String,
        JAPANESE: String,
        CHINESE: String,
        KOREAN: String,
      },
    },
  ],
  features: [
    {
      name: {
        RUSSIAN: String,
        ENGLISH: String,
        JAPANESE: String,
        CHINESE: String,
        KOREAN: String,
      },
      value: {
        RUSSIAN: String,
        ENGLISH: String,
        JAPANESE: String,
        CHINESE: String,
        KOREAN: String,
      },
    },
  ],
  externalCode: String,
  nearestCity: {
    type: Map,
    of: String,
    default: {},
  },
  validityYears: String,
  totalArea: Number,
  possibilityPurchasingObject: Boolean,
  services: {
    type: Map,
    of: String,
    default: {},
  },
  additionalServices: {
    type: Map,
    of: String,
    default: {},
  },
  administrator: {
    type: Map,
    of: String,
    default: {},
  },
  addressAdministrator: {
    type: Map,
    of: String,
    default: {},
  },
  contactAdministrator: {
    type: Map,
    of: String,
    default: {},
  },
  time: {
    type: Map,
    of: String,
    default: {},
  },
  availabilityFreeCustomZoneRegime: Boolean,
  residentCondition: {
    type: Map,
    of: String,
    default: {},
  },
  minInvestCost: Number,
  applicationForm: {
    type: Map,
    of: String,
    default: {},
  },
  createDateObject: String,
  photos: {
    type: [String],
    default: [],
  },
  documents: {
    type: [Schema.Types.Mixed],
    default: [],
  },
  industries: {
    type: [Schema.Types.Mixed],
    default: [],
  },
  geoType: {
    type: Schema.Types.Mixed,
    default: {},
  },
});

objectEntitySchema.set('toJSON', {
  transform: (doc, ret) => {
    const obj = { ...ret };
    delete obj.__v;
    delete obj.created;
    return obj;
  },
});

const ObjectEntityModel: Model<IObjectEntityDocument> =
  mongoose.model<IObjectEntityDocument>('ObjectEntity', objectEntitySchema);

export { ObjectEntityModel };
