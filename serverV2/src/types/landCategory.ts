import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface ILandCategory {
  title: ILanguageEntity;
  created: Date;
}
interface ILandCategoryDTO extends ILandCategory {
  id?: string;
}

interface ILandCategoryDocument extends ILandCategory, Document {
  _id: string;
  id?: string;
}

export { ILandCategory, ILandCategoryDTO, ILandCategoryDocument };
