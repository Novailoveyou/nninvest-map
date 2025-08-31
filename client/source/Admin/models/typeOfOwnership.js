class TypeOfOwnership {
    constructor(params = {}) {
        this.id = params.id;
        this.title = params.title;
    }

    convertToDTO() {
        let dto = {};

        if (this.id) {
            dto.id = this.id;
        }
        if (this.title) {
            dto.title = this.title;
        }
        return dto;
    }
}

export { TypeOfOwnership };
