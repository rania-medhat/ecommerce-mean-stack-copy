export interface IOverallStat {
  totalSalesAmount: number;
  totalQuntitySold: number;
  totalPurchases: number;
}

export interface ITopProduct {
  _id: string;
  name: string;
  revenue: number;
  quantitySold: number;
  imgURL: string;
}

export interface ITopUser {
  _id: string;
  name: string;
  totalSpent: number;
  totalPurchases: number;
  totalQuantity: number;
}

export interface IMonthlySales {
  _id: {
    year: number;
    month: number;
  };
  totalRevenue: number;
  quantity: number;
}

export interface ISalesReport {
  overAllStat: IOverallStat[];
  topProducts: ITopProduct[];
  salesByUser: ITopUser[];
  monthlySales: IMonthlySales[];
}

export interface IReportRes {
  message: string;
  data: ISalesReport[];
}
