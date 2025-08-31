import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface IStateObject {
  title: ILanguageEntity;
  status: string;
}

interface IStateObjectDTO extends IStateObject {
  id: string;
}

interface IStateObjectDocument extends IStateObject, Document {
  _id: string;
  createDate?: string;
}

export { IStateObject, IStateObjectDTO, IStateObjectDocument };
