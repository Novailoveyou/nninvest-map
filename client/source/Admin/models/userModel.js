import { BASE_STATUS } from '../../Global/enums/baseStatus';

class User {
    constructor(params = {}) {
        this.id = params.id;
        this.username = params.username;
        this.role = params.role;
        this.firstName = params.firstName;
        this.secondName = params.secondName;
        this.middleName = params.middleName;
        this.email = params.email;
        this.phone = params.phone;
        this.status = params.status ? BASE_STATUS[params.status] : BASE_STATUS.ACTIVE;
        this.roleGroup = params.roleGroup ? params.roleGroup : [];
        this.isInvestAuthorized = params.isInvestAuthorized ? params.isInvestAuthorized : false;
        this.municipalArea = params.municipalArea;
    }

    convertToCreateDTO() {
        let dto = {};
        dto.username = this.username;
        dto.password = this.password;
        if (this.firstName) {
            dto.firstName = this.firstName;
        }
        if (this.secondName) {
            dto.secondName = this.secondName;
        }
        if (this.middleName) {
            dto.middleName = this.middleName;
        }
        if (this.email) {
            dto.email = this.email;
        }
        if (this.phone) {
            dto.phone = this.phone;
        }
        dto.isInvestAuthorized = this.isInvestAuthorized;
        dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;

        return dto;
    }

    convertToUpdateDTO() {
        let dto = {};
        dto.id = this.id;
        dto.roleGroup =
            this.roleGroup && this.roleGroup.length ? this.roleGroup.map((item) => item.id) : [];
        dto.firstName = this.firstName ? this.firstName : null;
        dto.secondName = this.secondName ? this.secondName : null;
        dto.middleName = this.middleName ? this.middleName : null;
        dto.email = this.email ? this.email : null;
        dto.phone = this.phone ? this.phone : null;
        dto.isInvestAuthorized = this.isInvestAuthorized;
        dto.municipalArea = this.municipalArea ? this.municipalArea.value : null;

        return dto;
    }
}

export { User };
