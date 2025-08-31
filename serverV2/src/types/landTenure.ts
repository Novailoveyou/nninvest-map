import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface ILandTenure {
  title: ILanguageEntity;
  created: Date;
}
interface ILandTenureDTO extends ILandTenure {
  id?: string;
}

interface ILandTenureDocument extends ILandTenure, Document {
  _id: string;
  id?: string;
}

export { ILandTenure, ILandTenureDTO, ILandTenureDocument };
