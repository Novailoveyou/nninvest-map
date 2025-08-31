import { TLanguageTitle, ILanguageValues } from '@app-types';

const LANGUAGE_MAP: Record<TLanguageTitle, ILanguageValues> = {
  RUSSIAN: {
    name: 'Русский язык',
    publicName: 'Русский',
    value: 'RUSSIAN',
    clients: ['khv', 'nn'],
  },
  ENGLISH: {
    name: 'Английский язык',
    publicName: 'English',
    value: 'ENGLISH',
    clients: ['khv', 'nn'],
  },
  JAPANESE: {
    name: 'Японский язык',
    publicName: 'Японский язык',
    value: 'JAPANESE',
    clients: ['khv'],
  },
  CHINESE: {
    name: 'Китайский язык',
    publicName: '中国人',
    value: 'CHINESE',
    clients: ['khv'],
  },
  KOREAN: {
    name: 'Корейский язык',
    publicName: 'Корейский язык',
    value: 'KOREAN',
    clients: ['khv'],
  },
};

export { LANGUAGE_MAP };
