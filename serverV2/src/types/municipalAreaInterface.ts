import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface IMunicipalAreaContacts {
  name: string;
  photo?: string;
  phone: string;
  email: string;
  post: string;
}
interface IMunicipalArea {
  title: ILanguageEntity;
  areaContacts: IMunicipalAreaContacts[] | undefined | null;
  created: Date;
}
interface IMunicipalAreaDTO extends IMunicipalArea {
  id?: string;
}

interface IMunicipalAreaDocument extends IMunicipalArea, Document {
  _id: string;
  id?: string;
}

export {
  IMunicipalAreaContacts,
  IMunicipalArea,
  IMunicipalAreaDTO,
  IMunicipalAreaDocument,
};
