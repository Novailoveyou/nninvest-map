import { TErrorType, IError } from '@app-types';

const ERROR_INFO: Record<TErrorType, IError> = {
  REQUIRED_EMPTY: {
    code: 0,
    title: 'Переданы не все обязательные параметры',
    type: 'REQUIRED_EMPTY',
  },
  RESULT_EMPTY: {
    code: 1,
    title: 'По вашему запросу ничего не найдено',
    type: 'REQUIRED_EMPTY',
  },
  PERMISSION_DENIED: {
    code: 2,
    title: 'У вас нет доступа для совершения этого действия',
    type: 'PERMISSION_DENIED',
  },
};

export { ERROR_INFO };
