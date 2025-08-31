import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import LanguageEntityClass from '../enums/language';
import { CategoryDTOInterface, CategoryInterface } from '../global/interface/category';
import categoryService from '../services/categoryService';

class CategoryClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        name: {
            [`${LanguageEntityClass.enum.RUSSIAN}`]: String,
            [`${LanguageEntityClass.enum.ENGLISH}`]: String,
            [`${LanguageEntityClass.enum.JAPANESE}`]: String,
            [`${LanguageEntityClass.enum.CHINESE}`]: String,
            [`${LanguageEntityClass.enum.KOREAN}`]: String,
        },
        color: String,
        parentId: String,
        type: String,
        category: String,
        createDate: {
            type: Date,
            default: Date.now,
        },
        isDefault: Boolean,
        status: String,
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('Category', CategoryClass.schema);

    static dto(entity: CategoryInterface): (CategoryDTOInterface | Promise<CategoryDTOInterface>) {
        let dto: CategoryDTOInterface = {
            id: entity._id,
            name: entity.name,
            color: entity.color,
            fullName: entity.fullName || entity.name,
            type: entity.type,
            category: entity.category,
            status: entity.status,
            objectsCount: 0,
        };
        if (entity.parentId) {
            dto.parentId = entity.parentId;
        }
        return categoryService.subCategoryByParent(dto)
            .then((res: CategoryDTOInterface[]) => {
                dto.child = res;
                dto.child = dto.child.map(item => Object.assign(item, { color: item.color }));
                return categoryService.getCategoryObjectsCount(dto);
            })
            .then((objectsCount: number) => {
                dto.objectsCount = objectsCount;
                return dto;
            });
    }

    static minDto(entity: CategoryInterface): CategoryDTOInterface {
        let dto: CategoryDTOInterface = {
            id: entity._id,
            name: entity.name,
            fullName: entity.fullName || entity.name,
            type: entity.type,
            category: entity.category,
            color: entity.color,
            status: entity.status,
        };
        if (entity.parentId) {
            dto.parentId = entity.parentId;
        }
        return dto;
    }
}

export default CategoryClass;
