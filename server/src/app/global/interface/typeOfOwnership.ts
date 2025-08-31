import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';
export interface TypeOfOwnershipDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    created: number;
}

export interface TypeOfOwnershipInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    created?: number;
}
