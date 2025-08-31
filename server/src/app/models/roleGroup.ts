import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import { CategoryDTOInterface, CategoryInterface } from '../global/interface/category';
import { RoleGroupDTOInterface, RoleGroupInterface } from '../global/interface/roleGroup';
import Category from '../models/category';
import utilService from '../services/utilService';

class RoleGroupClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4,
        },
        title: String,
        categoryIds: {
            type: Array,
            default: [],
            required: true,
        },
        createDate: {
            type: Date,
            default: Date.now,
        },
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('RoleGroup', RoleGroupClass.schema);

    static dto(entity: RoleGroupInterface): (RoleGroupDTOInterface | Promise<RoleGroupDTOInterface>) {
        let dto: RoleGroupDTOInterface = {
            id: entity._id,
            title: entity.title,
        };
        if (!entity.categoryIds || !entity.categoryIds.length) {
            dto.categories = [];
            return dto;
        }
        return utilService.getEntityByIds<CategoryDTOInterface, CategoryInterface>(entity.categoryIds, Category.model, Category.minDto)
            .then((res: CategoryDTOInterface[]) => {
                dto.categories = res;
                return dto;
            });
    }

    static minDto(entity: RoleGroupInterface): RoleGroupDTOInterface {
        let dto: RoleGroupDTOInterface = {
            id: entity._id,
            title: entity.title,
        };
        return dto;
    }
}

export default RoleGroupClass;
