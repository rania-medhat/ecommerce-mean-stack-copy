import { Injectable, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';
import { tap } from 'rxjs';
import { IProduct, IProductsRes } from '../models/product';
import { ICategoryRes } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class Product {

  private apiURL=environment.API_URL+"product/";
  private selectedFile!: File;

  constructor(private _http:HttpClient){}

  onFileSelect(e: any) {
    this.selectedFile = e.target.files[0];
  }

  createProduct(productForm:IProduct){
    const token = localStorage.getItem('token');

    if(!token) {
      throw new Error('No authentication token found');
    }

    // Validate that file was selected
    if(!this.selectedFile) {
      throw new Error('No file selected');
    }

    const fd = new FormData();

    fd.append('name', productForm.name);
    fd.append('description', productForm.description);
    fd.append('price', productForm.price.toString());
    fd.append('stock', productForm.stock.toString());
    fd.append('category', productForm.category.toString());
    fd.append('season', String(productForm.season));
    fd.append('img', this.selectedFile, this.selectedFile.name);

    // Create a new HttpRequest with custom headers
    const options = {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };

    return this._http.post<IProductsRes>(this.apiURL, fd, options).pipe(tap((res)=>{
      return res;
    }))
  }

  updateProduct(productForm:IProduct, id:string){
    const token = localStorage.getItem('token');

    if(!token) {
      throw new Error('No authentication token found');
    }

    const fd = new FormData();

    fd.append('name', productForm.name);
    fd.append('description', productForm.description);
    fd.append('price', productForm.price.toString());
    fd.append('stock', productForm.stock.toString());
    fd.append('category', productForm.category.toString());
    fd.append('season', String(productForm.season));

    if(this.selectedFile) {
      fd.append('img', this.selectedFile);
    }

    return this._http.put<IProductsRes>(this.apiURL + id, fd, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).pipe(tap((res)=>{
      return res;
    }))
  }

  getProducts(){
    return this._http.get<IProductsRes>(this.apiURL);
  }

  getProductsByMainCategory(mainId:string){
    return this._http.get<IProductsRes>(this.apiURL + `category/main/${mainId}`);
  }
  getProductsBySubCategory(subId:string){
    return this._http.get<IProductsRes>(this.apiURL + `category/sub/${subId}`);
  }

  getProductBySlug(slug:string){
    return this._http.get<IProductsRes>(this.apiURL + `slug/${slug}`);
  }

//   getBySeason(season: string, mainId: string) {
//   return this.http.get<Product[]>(
//     `/api/products/main/${mainId}?season=${season}`
//   );
// }

  deleteProduct(id:string){
    const token = localStorage.getItem('token');

    if(!token) {
      throw new Error('No authentication token found');
    }

    return this._http.delete<IProductsRes>(this.apiURL + id, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
}
