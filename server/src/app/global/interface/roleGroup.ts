import * as mongoose from 'mongoose';
import { CategoryDTOInterface } from './category';

export interface RoleGroupDTOInterface {
    id?: string;
    title: string;
    categoryIds?: string[];
    categories?: CategoryDTOInterface[];
    createDate?: number;
}

export interface RoleGroupInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: string;
    categoryIds?: string[];
    createDate?: number;
}
