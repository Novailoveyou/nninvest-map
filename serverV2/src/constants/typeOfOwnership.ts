import { TTypeOfOwnership } from '@app-types';

const TYPE_OWNERSHIP: Record<TTypeOfOwnership, TTypeOfOwnership> = {
  MUNICIPAL: 'MUNICIPAL',
  REGIONAL: 'REGIONAL',
  FEDERAL: 'FEDERAL',
  PRIVATE: 'FEDERAL',
  UNLIMITED: 'UNLIMITED',
};

export { TYPE_OWNERSHIP };
