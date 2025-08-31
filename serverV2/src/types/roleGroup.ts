import { Document } from 'mongoose';
import { ICategoryDTO } from './category';

interface IRoleGroup {
  title: string;
  categoryIds?: string[];
  categories?: ICategoryDTO[];
  createDate?: number;
}
interface IRoleGroupDTO extends IRoleGroup {
  id?: string;
}

interface IRoleGroupDocument extends IRoleGroup, Document {
  _id: string;
  id?: string;
}

export { IRoleGroup, IRoleGroupDTO, IRoleGroupDocument };
