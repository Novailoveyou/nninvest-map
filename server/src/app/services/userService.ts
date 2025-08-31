import USER_ROLE from '../enums/userRole';
import { UserInterface } from '../global/interface/user';
import User from '../models/user';

class UserService {
    /**
     * Инициализируем таблицу пользователей
     */
    static initUser() {
        return new Promise((resolve, reject) => {
            User.model.remove({}, (err: any) => {
                if (err) {
                    return reject(err);
                }
                let users: UserInterface[] = [
                    User.createUser('admin', 'BHt(Y5*T', USER_ROLE.enum.ADMIN, {
                        roleGroup: [],
                        firstName: 'Админ',
                    }),
                ];
                users.forEach((item: UserInterface, index: number) => item.save((error: any) => {
                    if (error) {
                        return reject(error);
                    }
                    if (index === users.length - 1) {
                        return resolve(true);
                    }
                }));
            });
        });
    }
}

export default UserService;
