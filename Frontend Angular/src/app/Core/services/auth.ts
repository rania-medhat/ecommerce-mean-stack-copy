import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, tap } from 'rxjs';
import { ILogin, ILoginRes, IRegisterRes, IUser } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode, JwtPayload } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiURL = environment.API_URL + "login";

  private loggedIn=new BehaviorSubject<IUser|null>(null);

  constructor(private _http:HttpClient , private _router:Router) {};


register(formData:IUser){
  return this._http.post<IRegisterRes>(environment.API_URL + "register",formData).pipe(tap((res)=>{
    console.log(res);
  }));
}

  login(formData:ILogin){
    return this._http.post<ILoginRes>(this.apiURL,formData).pipe(tap((res)=>{
          localStorage.setItem('token',res.token);
const decode = jwtDecode<IUser>(res.token);
if(decode){
  this.loggedIn.next(decode);
}
if(decode.role === 'admin'){
this._router.navigate(['admin/dashboard'])
      }
      else{
this._router.navigate([''])
      }
      }

    ));
  }

  // logout(){
  //   localStorage.removeItem('token');
  //   this.loggedIn.next(null);
  //   this._router.navigate(['auth/login']);
  // }
  }

