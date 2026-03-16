
export interface ILoginResponse{
success: boolean,
message: string,
data: {
    accessToken: string,
    refreshToken: string,
    token: string,
    redirect: boolean,
    user: IUser
}
}


interface IUser{
    name: string,
    email: string,
    emailVerified: boolean,
    image?: string,
    createdAt: string,
    updatedAt: string,
    needPasswordChange: boolean,
    role: string,
    status: string,
    isDeleted: boolean,
    id: string
}
