import { TUserRole } from '@app-types';

const USER_ROLE: Record<TUserRole, TUserRole> = {
  ADMIN: 'ADMIN',
  OPERATOR: 'OPERATOR',
  INVEST_AUTHORIZED: 'INVEST_AUTHORIZED',
};

export { USER_ROLE };
