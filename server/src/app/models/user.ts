import * as crypto from 'crypto';
import * as mongoose from 'mongoose';
import * as uuid from 'node-uuid';
import BaseStatus from '../enums/baseStatus';
import USER_ROLE from '../enums/userRole';
import { CreateUserPropertiesInterface } from '../global/interface/createUserProperties';
import { RoleGroupDTOInterface, RoleGroupInterface } from '../global/interface/roleGroup';
import { UserDTOInterface, UserInterface } from '../global/interface/user';
import RoleGroup from '../models/roleGroup';
import utilService from '../services/utilService';

class UserClass {
    static schema: mongoose.Schema = new mongoose.Schema({
        _id: {
            type: String,
            default: uuid.v4 ,
        },
        username: {
            type: String,
            unique: true,
            required: true,
        },
        hashedPassword: {
            type: String,
            required: true,
        },
        salt: {
            type: String,
            required: true,
        },
        created: {
            type: Date,
            default: Date.now,
        },
        role: {
            type: String,
            required: true,
        },
        roleGroup: {
            type: Array,
            default: [],
        },
        firstName: String,
        secondName: String,
        middleName: String,
        email: String,
        phone: String,
        status: String,
        isInvestAuthorized: {
            type: Boolean,
            default: false,
        },
        municipalArea: {
            type: String,
            default: null
        }
    });

    static model: mongoose.Model<mongoose.Document> = mongoose.model('User', UserClass.schema);

    static dto(entity: UserInterface): (UserDTOInterface | Promise<UserDTOInterface>) {
        let dto: UserDTOInterface = {
            id: entity._id,
            username: entity.username,
            role: entity.role,
            roleGroup: [],
            firstName: entity.firstName,
            secondName: entity.secondName,
            middleName: entity.middleName,
            email: entity.email,
            phone: entity.phone,
            status: entity.status,
            isInvestAuthorized: entity.isInvestAuthorized,
            municipalArea: entity.municipalArea
        };
        if (!entity.roleGroup || !entity.roleGroup.length) {
            dto.roleGroup = [];
            return dto;
        }
        return utilService.getEntityByIds<RoleGroupDTOInterface, RoleGroupInterface>(entity.roleGroup, RoleGroup.model, RoleGroup.dto)
            .then((res: RoleGroupDTOInterface[]) => {
                dto.roleGroup = res;
                return dto;
            });
    }

    static _createSalt(): string {
        const length = 32;
        return crypto.randomBytes(length)
                     .toString('base64');
    }

    static _createHashedPassword(salt: string, password: string): string {
        return crypto.createHmac('sha1', salt)
                     .update(password)
                     .digest('hex');
    }

    static createUser(username: string, password: string, role: string = USER_ROLE.enum.OPERATOR, props: CreateUserPropertiesInterface): UserInterface {
        let salt = UserClass._createSalt();
        let user: UserInterface = Object.assign(new UserClass.model({}), {
            username,
            salt,
            role,
            hashedPassword: UserClass._createHashedPassword(salt, password),
            roleGroup: props.roleGroup,
            firstName: props.firstName,
            secondName: props.secondName,
            middleName: props.middleName,
            email: props.email,
            phone: props.phone,
            status: BaseStatus.enum.ACTIVE,
            isInvestAuthorized: props.isInvestAuthorized,
            municipalArea: props.municipalArea
        });
        return user;
    }

    static updatePassword(user: UserInterface, password: string): UserInterface {
        let salt = UserClass._createSalt();
        user.salt = salt;
        user.hashedPassword = UserClass._createHashedPassword(salt, password);
        return user;
    }
}

export default UserClass;
