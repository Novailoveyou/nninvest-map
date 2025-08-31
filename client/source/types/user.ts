export interface IUserInfo {
    access_token: string;
    refresh_token: string;
    roleGroup?: string;
}

export interface ITokenResponseData {
    access_token: string;
    refresh_token: string;
}

export type TTokenResponse = {
    data: ITokenResponseData;
};
