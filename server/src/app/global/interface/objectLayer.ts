import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';
export interface ObjectLayerDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    created: number;
}

export interface ObjectLayerInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    created?: number;
}
