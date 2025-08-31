import * as lodash from 'lodash';
import { SimpleEnumInterface } from '../global/interface/simpleEnum';

interface BusinessStatusObjectEntityInterface {
    [index: string]: string;
    BUSINESS_IDEA: string;
    DESIGN: string;
    BUILDING: string;
    EXPLOITATION: string;
}

interface BusinessStatusObjectValuesInterface {
    [index: string]: SimpleEnumInterface;
    BUSINESS_IDEA: SimpleEnumInterface;
    DESIGN: SimpleEnumInterface;
    BUILDING: SimpleEnumInterface;
    EXPLOITATION: SimpleEnumInterface;
}

class BusinessStatusObjectEntityClass {
    static enum: BusinessStatusObjectEntityInterface = {
        BUSINESS_IDEA: 'BUSINESS_IDEA',     // бизнес-идея
        DESIGN: 'DESIGN',                   // проектирование
        BUILDING: 'BUILDING',               // строительство
        EXPLOITATION: 'EXPLOITATION',       // эксплуатация
    };

    static value: BusinessStatusObjectValuesInterface = {
        BUSINESS_IDEA: {
            name: 'Бизнес-идея',
            value: 'BUSINESS_IDEA',
        },
        DESIGN: {
            name: 'Проектирование',
            value: 'DESIGN',
        },
        BUILDING: {
            name: 'Строительство',
            value: 'BUILDING',
        },
        EXPLOITATION: {
            name: 'Эксплуатация',
            value: 'EXPLOITATION',
        },
    };

    static getEnumByValue = (value: string): string | null => {
        let values: SimpleEnumInterface[] = lodash.values(BusinessStatusObjectEntityClass.value);
        let index: number = lodash.findIndex(values, (el: any) => el.name.indexOf(String(value)) !== -1);
        if (index === -1) {
            return null;
        }
        return BusinessStatusObjectEntityClass.enum[values[index].value];
    }
}

export default BusinessStatusObjectEntityClass;
