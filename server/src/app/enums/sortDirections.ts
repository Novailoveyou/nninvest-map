interface SortDirectionsInterface {
    [index: string]: string;
    SECOND_NAME: string;
    CREATE_DATE: string;
}

class SortDirectionsClass {
    static enum: SortDirectionsInterface = {
        SECOND_NAME: 'SECOND_NAME',
        CREATE_DATE: 'CREATE_DATE',
    };
}

export default SortDirectionsClass;
