import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface Industry {
  title: ILanguageEntity;
  created: Date;
}
interface IIndustryDTO extends Industry {
  id?: string;
}
interface IIndustryDocument extends Industry, Document {
  _id: string;
  id?: string;
}

export { IIndustryDTO, IIndustryDocument, Industry };
