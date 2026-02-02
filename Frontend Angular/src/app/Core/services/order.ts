import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Order {
  private apiURL = environment.API_URL + 'order/';

  constructor(private _http:HttpClient){}

  createOrder(orderData:any){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.post(this.apiURL, orderData, { headers }).pipe(tap(res=>res));
  }

  getUserOrders(){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.get(this.apiURL, { headers });
  }
}
