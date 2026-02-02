export interface IOrderItem {
  product: string;
  quantity: number;
  price: number;
}

export interface IOrder {
  _id?: string;
  user: string;
  items: IOrderItem[];
  address: string;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'cancelled';
  createdAt?: Date;
}

