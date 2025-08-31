import { Document } from 'mongoose';

interface ISharedMap {
  zoom: number;
  lat: number;
  lng: number;
  categories: string[];
  region: boolean;
  selectBaseLayer: string;
  selectLayer: string[];
}
interface ISharedMapDTO extends ISharedMap {
  id: string;
}

interface ISharedMapDocument extends ISharedMap, Document {
  _id: string;
}

export { ISharedMap, ISharedMapDTO, ISharedMapDocument };
