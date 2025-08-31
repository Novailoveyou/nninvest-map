import * as mongoose from 'mongoose';
import { RoleGroupDTOInterface } from './roleGroup';

export interface UserDTOInterface {
    id?: string;
    username: string;
    hashedPassword?: string;
    salt?: string;
    role: string;
    roleGroup: RoleGroupDTOInterface[];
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

export interface UserInterface extends mongoose.Document {
    _id: string;
    id?: string;
    username: string;
    hashedPassword?: string;
    salt?: string;
    role: string;
    roleGroup: string[] | null;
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
