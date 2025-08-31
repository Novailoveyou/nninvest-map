interface StatusObjectInterface {
    [index: string]: string;
    DRAFT: string;
    ACTIVE: string;
    DELETE: string;
    ON_PLACEMENT: string;
}

class StatusObjectClass {
    static enum: StatusObjectInterface = {
        DRAFT: 'DRAFT',
        ACTIVE: 'ACTIVE',
        DELETE: 'DELETE',
        ON_PLACEMENT: 'ON_PLACEMENT'
    };
}

export default StatusObjectClass;
