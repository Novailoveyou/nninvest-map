type TBusinessStatus = 'BUSINESS_IDEA' | 'DESIGN' | 'BUILDING' | 'EXPLOITATION';
interface ITBusinessStatus {
  name: string;
  value: TBusinessStatus;
  status: TBusinessStatus;
}

export { TBusinessStatus, ITBusinessStatus };
