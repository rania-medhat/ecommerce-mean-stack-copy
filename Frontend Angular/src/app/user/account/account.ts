
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-account',
  imports: [CommonModule],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit {
  user: any = null;

  ngOnInit(): void{
    const token = localStorage.getItem('token');
    if(!token) return;
    try{ this.user = jwtDecode(token); }catch{ this.user = null }
  }

}
