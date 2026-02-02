export interface IPayment {
  _id?: string;
  order: string;
  method: 'cash' | 'card';
  status: 'pending' | 'success' | 'failed';
}

