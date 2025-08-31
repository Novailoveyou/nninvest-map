import { BASE_STATUS } from '../../Global/enums/baseStatus';

class StateObject {
    constructor(params = {}) {
        this.id = params.id;
        this.title = params.title;
        this.status = params.status ? BASE_STATUS[params.status] : BASE_STATUS.ACTIVE;
    }

    convertToDTO() {
        let dto = {};
        if (this.id) {
            dto.id = this.id;
        }
        if (this.title) {
            dto.title = this.title;
        }
        if (this.status) {
            dto.status = this.status.value;
        }
        return dto;
    }
}

export { StateObject };
