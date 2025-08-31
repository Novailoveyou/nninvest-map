class RoleGroup {
    constructor(params = {}) {
        this.id = params.id;
        this.title = params.title;
        this.categories = params.categories ? params.categories : [];
    }

    convertToDTO() {
        let dto = {};

        if (this.id) {
            dto.id = this.id;
        }
        if (this.title) {
            dto.title = this.title;
        }
        dto.categoryIds =
            this.categories && this.categories.length ? this.categories.map((el) => el.id) : [];
        return dto;
    }
}

export { RoleGroup };
