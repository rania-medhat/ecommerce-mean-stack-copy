import { ICategory } from "./category";

export interface IProduct {
  _id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: ICategory | string;
  season?: 'summer' | 'winter' | 'all';
  imgURL?: string;
  isDeleted?: boolean;
  slug?: string;
}

export interface IProductsRes{
  message: string;
  data: IProduct | IProduct[];
}
