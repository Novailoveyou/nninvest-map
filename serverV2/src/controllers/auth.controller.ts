import { Response, Request } from 'express';
import { login, refresh } from '@services/auth.service';
import { HTTP_STATUS } from '@constants';
// import { ApiError } from '@utils';

const userInfoController = async (req: Request, res: Response) => {
  // const username = req.query.username as string;
  // const password = req.query.password as string;
  // const tokens = await login(username, password);

  // if (!tokens) {
  //   throw new ApiError(
  //     HTTP_STATUS.INTERNAL_SERVER_ERROR,
  //     'Не удалось получить токены',
  //   );
  // }

  res.status(HTTP_STATUS.OK).send({ data: req.user });
};

const tokenController = async (req: Request, res: Response) => {
  const { refreshToken, username, password, grantType } = req.body;

  const tokens =
    grantType === 'password'
      ? await login(username, password)
      : await refresh(refreshToken);

  res.status(HTTP_STATUS.OK).send({ data: tokens });
};

export { userInfoController, tokenController };
