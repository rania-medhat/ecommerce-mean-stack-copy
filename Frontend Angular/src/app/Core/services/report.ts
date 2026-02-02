import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import {  IReportRes } from '../models/report';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Report {
  private apiURL = environment.API_URL + "report";

        constructor(private _http:HttpClient) {};

  getReport(startDate?: string, endDate?: string){
    let params = new HttpParams();
    if(startDate){
      params = params.set('startDate', startDate);
    }
    if(endDate){
      params = params.set('endDate', endDate);
    }
    const token = localStorage.getItem('token');
    const headers: Record<string,string> = token ? { Authorization: `Bearer ${token}` } : {};
    return this._http.get<IReportRes>(this.apiURL, { params, headers }).pipe(
      tap((res)=>{ console.log(res); }),
      catchError(err => {
        console.error('Report fetch failed', err);
        return of({ message: 'error', data: [] } as IReportRes);
      })
    );

  }
}
