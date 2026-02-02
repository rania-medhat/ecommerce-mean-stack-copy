
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Order } from '../../Core/services/order';

@Component({
  selector: 'app-manage-orders',
  imports: [CommonModule],
  templateUrl: './manage-orders.html',
  styleUrl: './manage-orders.css',
})
export class ManageOrders implements OnInit {
  orders: any[] = [];
  isLoading = false;

  constructor(private _order:Order){}

  ngOnInit(): void{
    this.load();
  }

  load(){
    this.isLoading = true;
    this._order.getUserOrders().subscribe({next:(res:any)=>{ this.isLoading=false; this.orders = Array.isArray(res.data)? res.data : [] }, error: ()=> this.isLoading = false })
  }

}
