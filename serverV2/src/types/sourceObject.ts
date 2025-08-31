type TSourceObject = 'CUSTOM' | 'INVEST' | 'FILE';
interface ISourceObject extends Record<TSourceObject, TSourceObject> {
  CUSTOM: TSourceObject;
  INVEST: TSourceObject;
  FILE: TSourceObject;
}

export { ISourceObject, TSourceObject };
