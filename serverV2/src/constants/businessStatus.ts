import { TBusinessStatus, ITBusinessStatus } from '@app-types';

const BUSINESS_STATUS: Record<TBusinessStatus, ITBusinessStatus> = {
  BUSINESS_IDEA: {
    name: 'Бизнес-идея',
    value: 'BUSINESS_IDEA',
    status: 'BUSINESS_IDEA',
  },
  DESIGN: {
    name: 'Проектирование',
    value: 'DESIGN',
    status: 'DESIGN',
  },
  BUILDING: {
    name: 'Строительство',
    value: 'BUILDING',
    status: 'BUILDING',
  },
  EXPLOITATION: {
    name: 'Эксплуатация',
    value: 'EXPLOITATION',
    status: 'EXPLOITATION',
  },
};

export { BUSINESS_STATUS };
