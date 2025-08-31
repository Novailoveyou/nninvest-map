import { Document } from 'mongoose';

interface IAccessToken {
  userId: string;
  token: string;
  created: Date;
}
interface IAccessTokenDTO extends IAccessToken {
  id?: string;
}

interface IAccessTokenDocument extends IAccessToken, Document {
  _id: string;
  id?: string;
}

export { IAccessToken, IAccessTokenDTO, IAccessTokenDocument };
