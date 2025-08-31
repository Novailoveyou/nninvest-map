import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';
export interface LandCategoryDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    created: number;
}

export interface LandCategoryInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    created?: number;
}
