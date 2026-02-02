import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cart as CartService } from '../../Core/services/cart';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cart: any = null;
  isLoading = false;
  error = '';

  constructor(private _cartService: CartService){}

  ngOnInit(): void{
    this.loadCart();
  }

  loadCart(){
    this.isLoading = true;
    this._cartService.getCart().subscribe({
      next: (res:any)=>{
        this.isLoading = false;
        this.cart = res;
      },
      error: (err:any)=>{
        this.isLoading = false;
        this.error = err.error?.message || err.message || 'Failed to load cart';
      }
    })
  }

  remove(itemId:string){
    this._cartService.removeItem(itemId).subscribe({
      next: ()=> this.loadCart(),
      error: ()=>{}
    })
  }

  update(itemId:string, qty:number){
    this._cartService.updateItem(itemId, qty).subscribe({
      next: ()=> this.loadCart(),
      error: ()=>{}
    })
  }

}
