import { Document } from 'mongoose';
import { ILanguageEntity } from './language';

interface ITypeOfOwnership {
  title: ILanguageEntity;
  created: Date;
}
interface TypeOfOwnershipDTO extends ITypeOfOwnership {
  id?: string;
}

interface ITypeOfOwnershipDocument extends ITypeOfOwnership, Document {
  _id: string;
  readonly id: string;
}

type TTypeOfOwnership =
  | 'MUNICIPAL'
  | 'REGIONAL'
  | 'FEDERAL'
  | 'PRIVATE'
  | 'UNLIMITED';

export {
  ITypeOfOwnership,
  TypeOfOwnershipDTO,
  ITypeOfOwnershipDocument,
  TTypeOfOwnership,
};
