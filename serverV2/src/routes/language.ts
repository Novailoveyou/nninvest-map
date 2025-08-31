import { Router } from 'express';
import { getLanguageListController } from '@controllers/language.controller';

const languageRoute = Router();

languageRoute.get('/list', getLanguageListController);

export { languageRoute };
