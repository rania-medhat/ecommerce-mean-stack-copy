import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../Core/services/product';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any[] = [];
  isLoading = false;
  error = '';

  constructor(private _product:Product){}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(){
    this.isLoading = true;
    this._product.getProducts().subscribe({
      next: (res:any)=>{
        this.isLoading = false;
        this.products = Array.isArray(res.data) ? res.data as any[] : (res.data ? [res.data] : []);
      },
      error: (err:any)=>{
        this.isLoading = false;
        this.error = err.error?.message || err.message || 'Failed to load products';
      }
    })
  }

}
