// types/express/index.d.ts
import { IUserDocument } from '@app-types';

declare global {
  namespace Express {
    interface Request {
      user?: IUserDocument;
    }
  }
}
