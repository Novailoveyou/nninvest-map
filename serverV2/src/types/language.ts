interface ILanguageEntity {
  [index: string]: string;
  RUSSIAN: string;
  ENGLISH: string;
  JAPANESE: string;
  CHINESE: string;
  KOREAN: string;
}

type TLanguageTitle = 'RUSSIAN' | 'ENGLISH' | 'JAPANESE' | 'CHINESE' | 'KOREAN';
interface ILanguageValues {
  name: string;
  publicName: string;
  value: TLanguageTitle;
  clients: string[];
}
export { ILanguageEntity, TLanguageTitle, ILanguageValues };
