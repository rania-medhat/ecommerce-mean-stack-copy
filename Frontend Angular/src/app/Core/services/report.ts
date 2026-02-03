import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import {  IReportRes } from '../models/report';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Report {
  private apiURL = environment.API_URL + "report";

        constructor(private _http:HttpClient) {};

  getReport(startDate?: string, endDate?: string){
    let params=new HttpParams;
    if(startDate){
      params.set('startDate',startDate);
    }
    if(endDate){
      params.set('endDate',endDate);
    }
return this._http.get<IReportRes>(this.apiURL,{params}).pipe(tap((res)=>{
    console.log(res);
  }));

  }
}
