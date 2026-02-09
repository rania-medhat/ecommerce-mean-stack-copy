import { Component } from '@angular/core';
import { ICategory } from '../../Core/models/category';
import { IProduct, IProductsRes } from '../../Core/models/product';
import { ActivatedRoute } from '@angular/router';
import { Category } from '../../Core/services/category';
import { Product } from '../../Core/services/product';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  subCategories: ICategory[] = [];
  products: IProduct[] = [];
  mainCategoryId!: string;
  selectedSeason: string = '';

    constructor(
    private route: ActivatedRoute,
    private categoryService: Category,
    private productService: Product
  ) {}

  ngOnInit() {
    this.mainCategoryId = this.route.snapshot.params['id'];

    // sub categories
    this.categoryService.getSubCategories(this.mainCategoryId)
      .subscribe(res =>{
        this.subCategories = Array.isArray(res.data) ? res.data as ICategory[] : [res.data as ICategory];
        console.log(res);
      });

    // all products of main category
    this.loadMainProducts();
  }

  loadMainProducts() {
    this.selectedSeason = '';
    this.productService.getProductsByMainCategory(this.mainCategoryId)
      .subscribe(res => {
        this.products = Array.isArray(res.data) ? res.data as IProduct[] : [res.data as IProduct];
        console.log(res);
      }
      );
  }

filterBySub(subId?: string) {
    if (!subId) return;
    this.selectedSeason = '';
    this.productService.getProductsBySubCategory(subId)
      .subscribe(res =>{
        this.products = Array.isArray(res.data) ? res.data as IProduct[] : [res.data as IProduct];
        console.log(res);
      });
  }

  // filterBySeason(season: string) {
  //   this.selectedSeason = season;
  //   this.productService.getProducts(season, this.mainCategoryId)
  //     .subscribe(res => this.products = [res]);
  // }
}

