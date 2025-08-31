interface BaseStatusInterface {
    [index: string]: string;
    ACTIVE: string;
    DELETE: string;
}

class BaseStatusClass {
    static enum: BaseStatusInterface = {
        ACTIVE: 'ACTIVE',
        DELETE: 'DELETE',
    };
}

export default BaseStatusClass;
