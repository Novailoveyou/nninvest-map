interface TypeObjectInterface {
    [index: string]: string;
    INVESTMENT_OBJECT: string;
    INVESTMENT_SITE: string;
    PROPERTY: string;
    TASED: string;
    SEZ: string;
    TARIFF: string;
    MINERAL: string;
    ENGINEERING: string;
    BUSINESS_INCUBATORS: string;
    CLUSTER_DEVELOPMENT: string;
    ELECTRICITY_OBJECT: string;
    RAILWAY: string;
    TRANSPORT_INFRASTRUCRURE: string;
}

class TypeObjectClass {
    static enum: TypeObjectInterface = {
        INVESTMENT_OBJECT: 'INVESTMENT_OBJECT',
        INVESTMENT_SITE: 'INVESTMENT_SITE',
        PROPERTY: 'PROPERTY',
        TASED: 'TASED',
        SEZ: 'SEZ',
        TARIFF: 'TARIFF',
        MINERAL: 'MINERAL',
        ENGINEERING: "ENGINEERING",
        BUSINESS_INCUBATORS: 'BUSINESS_INCUBATORS',
        CLUSTER_DEVELOPMENT: 'CLUSTER_DEVELOPMENT',
        ELECTRICITY_OBJECT: 'ELECTRICITY_OBJECT',
        RAILWAY: "RAILWAY",
        TRANSPORT_INFRASTRUCRURE: "TRANSPORT_INFRASTRUCRURE",
    };
}

export default TypeObjectClass;
