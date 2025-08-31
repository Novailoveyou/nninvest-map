import * as mongoose from 'mongoose';
export interface AccessTokenDTOInterface {
    id?: string;
    userId: string;
    token: string;
    created: number;
}

export interface AccessTokenInterface extends mongoose.Document {
    _id: string;
    id?: string;
    userId: string;
    token: string;
    created?: number;
}
