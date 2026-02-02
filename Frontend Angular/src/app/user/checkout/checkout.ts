import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cart as CartService } from '../../Core/services/cart';
import { Order } from '../../Core/services/order';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  cart: any = null;
  address = '';
  isLoading = false;
  error = '';

  constructor(private _cart:CartService, private _order:Order, private _router:Router){}

  ngOnInit(): void{
    this._cart.getCart().subscribe({next:(res:any)=> this.cart = res, error: ()=>{}})
  }

  placeOrder(){
    if(!this.cart) return;
    this.isLoading = true;
    const orderData = { items: this.cart.items, address: this.address, totalAmount: this.cart.totalPrice };
    this._order.createOrder(orderData).subscribe({
      next: ()=>{
        this.isLoading = false;
        this._router.navigate(['/orders']);
      },
      error: (err:any)=>{
        this.isLoading = false;
        this.error = err.error?.message || err.message || 'Failed to place order';
      }
    })
  }

}
