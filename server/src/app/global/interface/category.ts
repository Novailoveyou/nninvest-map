import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';

export interface CategoryDTOInterface {
    [index: string]: any;
    id?: string | null;
    name: LanguageEntityInterface;
    fullName?: LanguageEntityInterface | null;
    type: string | null;
    category: string | null;
    color: string | null;
    parentId?: string | null;
    child?: CategoryDTOInterface[] | null;
    status: string;
    objectsCount?: number;
}

export interface CategoryInterface extends mongoose.Document {
    [index: string]: any;
    _id: string;
    id?: string;
    name: LanguageEntityInterface;
    fullName?: LanguageEntityInterface | null | any;
    type: string | null;
    category: string | null;
    color: string | null;
    parentId?: string | null;
    status: string;
}
