interface VisualTypeObjectInterface {
    [index: string]: string;
    POINT: string;
    LINE: string;
    POLYGON: string;
}

class VisualTypeObjectClass {
    static enum: VisualTypeObjectInterface = {
        POINT: 'POINT',
        LINE: 'LINE',
        POLYGON: 'POLYGON',
    };
}

export default VisualTypeObjectClass;
