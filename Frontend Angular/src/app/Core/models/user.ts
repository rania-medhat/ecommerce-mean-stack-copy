export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  token?: string;
  password:string;
  phone?:string;
}

export interface ILogin{
    email:string;
    password:string;
}

export interface ILoginRes{
    message:string;
    token:string;
}

export interface IRegisterRes{
    message:string;
    user:IUser;
}

