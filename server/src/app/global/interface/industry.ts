import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';
export interface IndustryDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    created: number;
}

export interface IndustryInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    created?: number;
}
