interface ErrorTypeValueInterface {
    title: string;
    value: string;
    code: number;
}

interface ErrorTypeInterface {
    [index: string]: ErrorTypeValueInterface;
    REQUIRED_EMPTY: ErrorTypeValueInterface;
    RESULT_EMPTY: ErrorTypeValueInterface;
    PERMISSION_DENIED: ErrorTypeValueInterface;
}

class ErrorTypeClass {
    static enum: ErrorTypeInterface = {
        REQUIRED_EMPTY: {
            value: 'REQUIRED_EMPTY',
            code: 0,
            title: 'Переданы не все обязательные параметры',
        },
        RESULT_EMPTY: {
            value: 'RESULT_EMPTY',
            code: 1,
            title: 'По вашему запросу ничего не найдено',
        },
        PERMISSION_DENIED: {
            value: 'PERMISSION_DENIED',
            code: 2,
            title: 'У вас нет доступа для совершения этого действия',
        },
    };
}

export default ErrorTypeClass;
