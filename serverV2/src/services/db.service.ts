import {
  AccessTokenModel,
  CategoryModel,
  RefreshTokenModel,
  UserModel,
} from '@models';
import { ICategoryDocument, IUserDocument } from '@app-types';
import { USER_ROLE } from '@constants';
import fs from 'fs';

const initRefreshToken = async (): Promise<boolean> => {
  try {
    await RefreshTokenModel.deleteMany({});
    // eslint-disable-next-line no-console
    console.info('RefreshTokenModel успешно отчищена и создана');
    return true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    throw err;
  }
};

const initAccessToken = async () => {
  try {
    await AccessTokenModel.deleteMany({});
    // eslint-disable-next-line no-console
    console.info('RefreshTokenModel успешно отчищена и создана');
    return true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    throw err;
  }
};

const initUser = async (): Promise<boolean> => {
  try {
    await UserModel.deleteMany({});

    const { MONGO_USER, MONGO_PASS } = process.env;

    const users: IUserDocument[] = [
      new UserModel({
        login: MONGO_USER,
        password: MONGO_PASS,
        role: USER_ROLE.ADMIN,
        roleGroup: [],
        firstName: 'Админ',
      }),
    ];

    await Promise.all(users.map((user) => user.save()));
    // eslint-disable-next-line no-console
    console.info('Пользователи успешно созданы');

    return true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Ошибка при создании пользователей:', err);
    throw err;
  }
};

const initAuth = async () => {
  await Promise.all([initRefreshToken(), initAccessToken(), initUser()]);
};

const initCategory = async () => {
  await CategoryModel.deleteMany();

  // const category: ICategoryDocument = [];
  //
  // const csvData = await new Promise<any[]>((resolve, reject) => {
  //   const records: any[] = [];
  //   fs.createReadStream('data/category.csv')
  //     .pipe(parse({ delimiter: ';' }))
  //     .on('data', (row) => records.push(row))
  //     .on('end', () => resolve(records))
  //     .on('error', (err) => reject(err));
  // });
};
const initDB = async () => {
  // return Promise.all([initAuth(), initCategory()]);
  await initAuth();
  await initCategory();
};

export { initDB };
