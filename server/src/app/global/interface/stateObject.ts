import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';

export interface StateObjectDTOInterface {
    id: string;
    title: LanguageEntityInterface;
    status: string;
}

export interface StateObjectInterface extends mongoose.Document {
    _id: string;
    title: LanguageEntityInterface;
    status: string;
    createDate?: string;
}
