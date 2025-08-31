class MunicipalArea {
    constructor(params = {}) {
        this.id = params.id || params._id;
        this.title = params.title;
        this.areaContacts = params.areaContacts || [];
        this._id = undefined;
    }

    convertToDTO() {
        let dto = {};

        if (this.id) {
            dto.id = this.id;
        }
        if (this.title) {
            dto.title = this.title;
        }
        if (this.areaContacts) {
            dto.areaContacts = this.areaContacts.filter((el) =>
                el.name['RUSSIAN'] ||
                el.name['ENGLISH'] ||
                el.post['RUSSIAN'] ||
                el.post['ENGLISH'] ||
                el.phone ||
                el.email
                    ? el
                    : null,
            );
        }
        return dto;
    }

    filterContacts(element) {
        return element.map;
    }
}

export { MunicipalArea };
