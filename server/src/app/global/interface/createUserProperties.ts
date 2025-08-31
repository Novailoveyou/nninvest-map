export interface CreateUserPropertiesInterface {
    roleGroup: string[] | null;
    firstName?: string | null;
    secondName?: string | null;
    middleName?: string | null;
    email?: string | null;
    phone?: string | null;
    isInvestAuthorized?: boolean;
    municipalArea: string | null;
}
