import { SimpleObjectInterface } from 'ws-react-global-module/lib/interfaces';
import { TypeService } from 'ws-react-global-module/lib/services';

export enum TypeAreaEnum {
    BROWNFIELD = 'BROWNFIELD',
    GREENFIELD = 'GREENFIELD',
}

export interface ITypeArea {
    [value: string]: SimpleObjectInterface;
    BROWNFIELD: SimpleObjectInterface;
    GREENFIELD: SimpleObjectInterface;
}

const TYPE_AREA: ITypeArea = {
    BROWNFIELD: {
        name: 'Brownfield',
        value: 'BROWNFIELD',
    },
    GREENFIELD: {
        name: 'Greenfield',
        value: 'GREENFIELD',
    },
};

export default TYPE_AREA;

export const TypeAreaType = TypeService.createEnum<TypeAreaEnum>(TypeAreaEnum, 'TypeAreaEnum');
