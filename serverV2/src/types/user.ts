import { Document, SortOrder } from 'mongoose';
import { IRoleGroupDTO } from './roleGroup';

interface IUserData {
  roleGroup: string[] | null;
  username: string;
  hashedPassword?: string;
  salt?: string;
  role: string;
  created?: number;
  firstName?: string | null;
  secondName?: string | null;
  middleName?: string | null;
  email?: string | null;
  phone?: string | null;
  status?: string;
  isInvestAuthorized?: boolean;
  municipalArea: string | null;
}

type ExcludeDTO = 'roleGroup';
interface IUserDTO extends Omit<IUserData, ExcludeDTO> {
  id?: string;
  roleGroup: IRoleGroupDTO[];
}

interface IUserDocument extends IUserData, Document {
  _id: string;
  readonly id: string;
}

type TUserOperatorSubRole = 'INVEST_AUTHORIZED';
type TUserRole = 'ADMIN' | 'OPERATOR' | TUserOperatorSubRole;

interface ICreateUserProperties {
  roleGroup: TUserRole[] | null;
  firstName: string | null;
  secondName: string | null;
  middleName: string | null;
  email: string | null;
  phone: string | null;
  isInvestAuthorized: boolean;
  municipalArea: string | null;
}

interface ICreateUser {
  username: string;
  password: string;
  role: TUserRole;
  props: ICreateUserProperties;
}

interface IUpdateUser {
  roleGroup: TUserRole;
  firstName: string;
  secondName: string;
  middleName: string;
  email: string;
  phone: string;
  isInvestAuthorized: boolean;
  municipalArea: string;
}

interface IListParamsInterface {
  role?: string;
  _id?: string;
  secondName?: RegExp;
  status?: string;
}

interface ISort {
  [key: string]: SortOrder | { $meta: unknown } | undefined;
  secondName?: SortOrder;
  created?: SortOrder;
}

export {
  IUserDTO,
  IUserDocument,
  ICreateUserProperties,
  IUserData,
  TUserRole,
  TUserOperatorSubRole,
  ICreateUser,
  IListParamsInterface,
  ISort,
  IUpdateUser,
};
