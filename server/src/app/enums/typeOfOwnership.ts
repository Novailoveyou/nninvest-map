interface TypeOfOwnershipInterface {
    [index: string]: string;
    MUNICIPAL: string;
    REGIONAL: string;
    FEDERAL: string;
    PRIVATE: string;
    UNLIMITED: string;
}

class TypeOfOwnershipClass {
    static enum: TypeOfOwnershipInterface = {
        MUNICIPAL: 'MUNICIPAL',
        REGIONAL: 'REGIONAL',
        FEDERAL: 'FEDERAL',
        PRIVATE: 'FEDERAL',
        UNLIMITED: 'UNLIMITED',
    };
}

export default TypeOfOwnershipClass;
