import * as mongoose from 'mongoose';
import { LanguageEntityInterface } from './language';

export interface AvailableLanguagesInterface {
    RUSSIAN: boolean;
    ENGLISH: boolean;
    JAPANESE: boolean;
    CHINESE: boolean;
    KOREAN: boolean;
}

export interface LayersDTOInterface {
    id?: string;
    title: LanguageEntityInterface;
    availableLanguages: AvailableLanguagesInterface;
    url: string;
    status: string;
    layers: string[];
    format: string;
    srs: string;
    version: string;

    type: string;
}

export interface LayersInterface extends mongoose.Document {
    _id: string;
    id?: string;
    title: LanguageEntityInterface;
    availableLanguages: AvailableLanguagesInterface;
    url: string;
    status: string;
    layers: string[];
    format: string;
    srs: string;
    version: string;

    type: string;
}
