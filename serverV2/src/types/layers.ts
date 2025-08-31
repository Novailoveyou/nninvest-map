import { Document } from 'mongoose';
import { IUserDocument } from '@app-types/user';
import { ILanguageEntity } from './language';

interface IAvailableLanguages {
  RUSSIAN: boolean;
  ENGLISH: boolean;
  JAPANESE: boolean;
  CHINESE: boolean;
  KOREAN: boolean;
}

interface ILayers {
  title: ILanguageEntity;
  availableLanguages: IAvailableLanguages;
  url: string;
  status: string;
  layers: string[];
  format: string;
  srs: string;
  version: string;
  type: string;
}

interface ILayersDocument extends ILayers, Document {
  _id: string;
  id?: string;
}

interface ILayersListParams {
  user: IUserDocument | null;
  pageSize: number;
  pageNo: number;
  searchString?: string;
  status?: string;
  language?: string;
}

export { IAvailableLanguages, ILayers, ILayersDocument, ILayersListParams };
