interface UserOperatorSubRole {
    [index: string]: string;
    INVEST_AUTHORIZED: string;
}

class UserOperatorSubRoleClass {
    static enum: UserOperatorSubRole = {
        INVEST_AUTHORIZED: 'INVEST_AUTHORIZED',
    };
}

export default UserOperatorSubRoleClass;
