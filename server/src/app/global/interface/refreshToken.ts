import * as mongoose from 'mongoose';

export interface RefreshTokenDTOInterface {
    id?: string;
    userId: string;
    token: string;
    created: number;
}

export interface RefreshTokenInterface extends mongoose.Document {
    _id: string;
    id?: string;
    userId: string;
    token: string;
    created?: number;
}
