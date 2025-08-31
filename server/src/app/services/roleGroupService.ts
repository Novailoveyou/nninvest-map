import BaseStatusClass from '../enums/baseStatus';
import USER_ROLE from '../enums/userRole';
import { CategoryInterface } from '../global/interface/category';
import { RoleGroupDTOInterface, RoleGroupInterface } from '../global/interface/roleGroup';
import { UserInterface } from '../global/interface/user';
import Category from '../models/category';
import RoleGroup from '../models/roleGroup';
import utilService from '../services/utilService';

class RoleGroupService {
    /**
     * Инициализируем таблицу ролевых групп
     */
    static initRoleGroup() {
        return new Promise((resolve, reject) => {
            RoleGroup.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }
                return resolve(true);
            });
        });
    }

    /**
     * Получить список айдишников категорий доступных пользователю
     */
    static getAvailableCategoriesByUser(user: UserInterface | null): Promise<string[]> {
        let availableCategories: string[] = [];
        if (user && user.role === USER_ROLE.enum.ADMIN) {
            return new Promise((resolve, reject) => {
                Category.model
                    .find({
                        status: BaseStatusClass.enum.ACTIVE,
                    })
                    .exec((err: any, category: CategoryInterface[]) => resolve(category.map((cat: CategoryInterface) => cat.id ? cat.id : '')));
            });
        }
        return utilService.getEntityByIds<RoleGroupDTOInterface, RoleGroupInterface>(user ? user.roleGroup : [], RoleGroup.model, RoleGroup.dto)
            .then((res: RoleGroupDTOInterface[]) => {
                res.forEach(item => item.categories ? item.categories.forEach(cat => cat && cat.id ? availableCategories.push(cat.id) : null) : null);
                return availableCategories;
            });
    }
}

export default RoleGroupService;
