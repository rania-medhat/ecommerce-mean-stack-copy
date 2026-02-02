import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Payment {
  private apiURL = environment.API_URL + 'payment/';

  constructor(private _http:HttpClient){}

  createPaymentIntent(data:any){
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.post(this.apiURL, data, { headers }).pipe(tap(res=>res));
  }
}
