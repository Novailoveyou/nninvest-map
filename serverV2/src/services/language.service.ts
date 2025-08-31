import { LANGUAGE_MAP } from '@constants';
import { TLanguageTitle, ILanguageValues } from '@app-types';

const DEFAULT_LANGUAGE: TLanguageTitle = 'RUSSIAN';

const getLanguageList = (
  client: string,
): (ILanguageValues & { default: boolean })[] => {
  return Object.values(LANGUAGE_MAP)
    .filter((lang) => lang.clients.includes(client))
    .map((lang) => ({
      ...lang,
      default: lang.value === DEFAULT_LANGUAGE,
    }));
};

export { getLanguageList };
