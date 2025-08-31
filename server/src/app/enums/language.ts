import { LanguageEntityInterface } from '../global/interface/language';
import { SimpleEnumInterface } from '../global/interface/simpleEnum';

interface ILanguageValuesItem extends SimpleEnumInterface {
    clients: string[];
    publicName: string;
}

interface LanguageValuesInterface {
    [index: string]: ILanguageValuesItem;
    RUSSIAN: ILanguageValuesItem;
    ENGLISH: ILanguageValuesItem;
    JAPANESE: ILanguageValuesItem;
    CHINESE: ILanguageValuesItem;
    KOREAN: ILanguageValuesItem;
}

class LanguageEntityClass {
    static enum: LanguageEntityInterface = {
        RUSSIAN: 'RUSSIAN',     // Русский язык
        ENGLISH: 'ENGLISH',     // Английский язык
        JAPANESE: 'JAPANESE',   // Японский язык
        CHINESE: 'CHINESE',     // Китайский язык
        KOREAN: 'KOREAN',       // Корейский язык
    };

    static value: LanguageValuesInterface = {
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

    static getEnumByValue = (value: string): string | null => {
        let values: SimpleEnumInterface[] = Object.values(LanguageEntityClass.value);
        let index: number = values.findIndex(el => el.name.indexOf(String(value)) !== -1);
        if (index === -1) {
            return null;
        }
        return LanguageEntityClass.enum[values[index].value];
    }

    static DEFAULT_LANGUAGE: string = LanguageEntityClass.enum.RUSSIAN;
}

export default LanguageEntityClass;
