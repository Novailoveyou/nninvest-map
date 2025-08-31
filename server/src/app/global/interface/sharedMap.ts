import * as mongoose from 'mongoose';

export interface SharedMapDTOInterface {
    id: string;
    zoom: number;
    lat: number;
    lng: number;
    categories: string[];
    region: boolean;
    selectBaseLayer: string;
    selectLayer: string[];
}

export interface SharedMapInterface extends mongoose.Document {
    _id: string;
    zoom: number;
    lat: number;
    lng: number;
    categories: string[];
    region: boolean;
    selectBaseLayer: string;
    selectLayer: string[];
}
