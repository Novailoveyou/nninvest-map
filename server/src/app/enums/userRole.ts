interface UserRoleInterface {
    [index: string]: string;
    ADMIN: string;
    OPERATOR: string;
    
}

class UserRoleClass {
    static enum: UserRoleInterface = {
        ADMIN: 'ADMIN',
        OPERATOR: 'OPERATOR',
        INVEST_AUTHORIZED: 'INVEST_AUTHORIZED',
    };
}

export default UserRoleClass;
