import { TYPE_CATEGORY } from '../enums/typeCategory';
import { TYPE_OBJECT } from '../enums/typeObject';
import { BASE_STATUS } from '../../Global/enums/baseStatus';

/**
 * Класс категории объекта для карты
 */
export class Category {
    constructor(params) {
        this.id = params.id;
        this.name = params.name;
        this.fullName = params.fullName;
        this.child = params.child ? params.child.map((item) => new Category(item)) : [];
        this.parentId = params.parentId ? params.parentId : null;
        this.type = params.type ? TYPE_CATEGORY[params.type] : TYPE_CATEGORY.TRANSPORT_LOGIC;
        this.category = params.category ? TYPE_OBJECT[params.category] : null;
        this.color = params.color ? params.color : '';
        this.status = params.status ? BASE_STATUS[params.status] : BASE_STATUS.ACTIVE;
        this.objectsCount = params.objectsCount;
    }

    updateIcon(icon) {
        this.type.iconFile = icon;
    }

    convertToDTO() {
        let dto = {};
        if (this.id) {
            dto.id = this.id;
        }
        if (this.name) {
            dto.name = this.name;
        }
        if (this.status) {
            dto.status = this.status.value;
        }
        if (this.type) {
            dto.type = this.type.value;
        }
        if (this.color) {
            dto.color = this.color;
        }
        if (this.category) {
            dto.category = this.category.value;
        }
        if (this.parentId) {
            dto.parentId = this.parentId;
        }
        return dto;
    }
}
