
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../Core/services/product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featured: any[] = [];
  isLoading = false;

  constructor(private _product:Product){}

  ngOnInit(): void{
    this.loadFeatured();
  }

  loadFeatured(){
    this.isLoading = true;
    this._product.getProducts().subscribe({next:(res:any)=>{ this.isLoading=false; this.featured = Array.isArray(res.data)? res.data as any[] : (res.data? [res.data]:[]); }, error: ()=>{ this.isLoading=false }})
  }

}
