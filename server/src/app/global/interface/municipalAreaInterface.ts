import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';
export interface MunicipalAreaDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    areaContacts: MunicipalAreaContacts[] | undefined | null;
    created: number;
}

export interface MunicipalAreaContacts {
    name: string;
    photo?: string;
    phone: string;
    email: string;
    post: string;
}

export interface MunicipalAreaInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    areaContacts?: MunicipalAreaContacts[] | undefined | null;
    created?: number;
}
