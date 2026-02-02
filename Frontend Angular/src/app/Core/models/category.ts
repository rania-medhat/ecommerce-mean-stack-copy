export interface ICategory {
  _id?: string;
  name: string;
  parent: ICategory; // subcategory
  imgURL?: string;
}

export interface ICategoryRes {
  message: string;
  data: ICategory | ICategory[];
}

