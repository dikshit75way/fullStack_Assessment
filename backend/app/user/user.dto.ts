import { baseSchema } from "../common/dto/base.dto";

export interface IUser extends baseSchema {
  name : string ;
  email : string ;
  password : string ;
  role : "User" | "Admin"
  walletBalance : number ;
}

export interface IJwtPayload {
  _id: any;
  role: string;
}