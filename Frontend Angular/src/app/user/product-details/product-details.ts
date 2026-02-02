import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../../Core/services/product';
import { Cart } from '../../Core/services/cart';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  product: any = null;
  isLoading = false;
  error = '';

  constructor(private _route:ActivatedRoute, private _product:Product, private _cart:Cart){}

  ngOnInit(): void{
    const id = this._route.snapshot.paramMap.get('id') || '';
    if(!id) return;
    this.isLoading = true;
    this._product.getProductById(id).subscribe({
      next: (res:any)=>{
        this.isLoading = false;
        this.product = res.data;
      },
      error: (err:any)=>{
        this.isLoading = false;
        this.error = err.error?.message || err.message || 'Failed to load product';
      }
    })
  }

  addToCart(qty:any = 1){
    const q = Number(qty) || 1;
    if(!this.product || !this.product._id) return;
    this._cart.addToCart(this.product._id, q).subscribe(()=>{});
  }

}
