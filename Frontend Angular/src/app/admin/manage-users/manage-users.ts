
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-manage-users',
  imports: [CommonModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css',
})
export class ManageUsers implements OnInit {
  users: any[] = [];
  isLoading = false;

  constructor(private _http:HttpClient){}

  ngOnInit(): void{
    this.load();
  }

  load(){
    this.isLoading = true;
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    this._http.get(environment.API_URL + 'user', { headers }).subscribe({next:(res:any)=>{ this.isLoading=false; this.users = res.data || res; }, error: ()=> this.isLoading = false})
  }

}
