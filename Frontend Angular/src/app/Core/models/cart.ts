import { IProduct } from "./product";
import { IUser } from "./user";

export interface ICartItem {
  product: IProduct;
  quantity: number;
  priceAtAddTime: number;
}

export interface ICart {
   _id?: string;
  user: IUser;
  items: ICartItem[];
  totalPrice: number;
}
