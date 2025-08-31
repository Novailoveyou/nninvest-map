import { Document } from 'mongoose';

interface IRefreshToken {
  userId: string;
  token: string;
  created: Date;
}
interface IRefreshTokenDTO extends IRefreshToken {
  id?: string;
}

interface IRefreshTokenDocument extends IRefreshToken, Document {
  _id: string;
  id?: string;
}

export { IRefreshToken, IRefreshTokenDTO, IRefreshTokenDocument };
