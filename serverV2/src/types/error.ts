type TErrorType = 'REQUIRED_EMPTY' | 'RESULT_EMPTY' | 'PERMISSION_DENIED';
interface IError {
  code: number;
  title: string;
  type: TErrorType;
}

export { TErrorType, IError };
