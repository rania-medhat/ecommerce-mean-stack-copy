import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private apiURL = environment.API_URL + 'cart/';

  constructor(private _http:HttpClient){}

  addToCart(productId:string, quantity:number){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.post(this.apiURL, { product: productId, quantity }, { headers }).pipe(tap(res => res));
  }

  getCart(){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.get(this.apiURL, { headers });
  }

  removeItem(itemId:string){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.delete(this.apiURL + itemId, { headers });
  }

  updateItem(itemId:string, quantity:number){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.put(this.apiURL + itemId, { quantity }, { headers });
  }
}
