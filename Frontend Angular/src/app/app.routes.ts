import { Routes } from '@angular/router';
import { Home } from './user/home/home';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Products } from './user/products/products';
import { Cart } from './user/cart/cart';
import { Checkout } from './user/checkout/checkout';
import { Order } from './user/order/order';
import { ProductDetails } from './user/product-details/product-details';
import { Admin } from './admin/admin';
import { ManageProducts } from './admin/manage-products/manage-products';
import { ManageCategories } from './admin/manage-categories/manage-categories';
import { ManageOrders } from './admin/manage-orders/manage-orders';
import { Report } from './admin/report/report';
import { NotFound } from './not-found/not-found';
import { User } from './user/user';
import { Account } from './user/account/account';
import { ManageUsers } from './admin/manage-users/manage-users';
import { Dashboard } from './admin/dashboard/dashboard';

export const routes: Routes = [
  {
    path:'auth',
    children:[
      { path:'login', component: Login },
      { path:'register', component: Register },
    ]
  },

  {
    path:'',
    // canActivate:[AuthGuard],
    component:User,
    children:[
      { path:'', component: Home ,pathMatch:'full'},
      {path:'home',component:Home},
      { path:'products/:id', component: Products },
      { path:'cart', component: Cart },
      { path:'checkout', component: Checkout },
      { path:'orders', component: Order },
      {path:'account',component:Account},
      { path:'product/:id', component: ProductDetails }
    ]
  },

  {
    path:'admin',
    // canActivate:[AuthGuard, RoleGuard],
    component: Admin,
    children:[
      { path:'manage-products', component: ManageProducts },
      { path:'manage-categories', component: ManageCategories },
      { path:'manage-orders', component: ManageOrders },
      { path:'report', component: Report },
      { path:'manage-users', component: ManageUsers },
      { path:'dashboard', component: Dashboard },
    ]
  },

  { path:'**', component: NotFound }

];
