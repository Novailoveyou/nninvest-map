interface SourceObjectInterface {
    [index: string]: string;
    CUSTOM: string;
    INVEST: string;
    FILE: string;
}

class SourceObjectClass {
    static enum: SourceObjectInterface = {
        CUSTOM: 'CUSTOM',
        INVEST: 'INVEST',
        FILE: 'FILE',
    };
}

export default SourceObjectClass;
