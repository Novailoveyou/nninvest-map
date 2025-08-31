import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface IObjectLayer {
  title: ILanguageEntity;
  created: Date;
}
interface IObjectLayerDTO extends IObjectLayer {
  id?: string;
}

interface IObjectLayerDocument extends IObjectLayer, Document {
  _id: string;
  id?: string;
}

export { IObjectLayer, IObjectLayerDTO, IObjectLayerDocument };
