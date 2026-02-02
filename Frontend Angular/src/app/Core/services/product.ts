import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { IProduct, IProductsRes } from '../models/product';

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
    return this._http.get<IProductsRes>(this.apiURL).pipe(
      tap(res=>res),
      catchError(err => {
        if(err && err.status === 404){
          return this._http.get<IProductsRes>(environment.API_URL + 'products/').pipe(tap(res=>res));
        }
        return of({ message: 'error', data: [] } as IProductsRes);
      })
    );
  }

  getProductsByCategory(categoryId:string){
    return this._http.get<IProductsRes>(this.apiURL + `category/${categoryId}`);
  }

  getProductBySlug(slug:string){
    return this._http.get<IProductsRes>(this.apiURL + `slug/${slug}`);
  }

  getProductById(id:string){
    return this._http.get<IProductsRes>(this.apiURL + id).pipe(
      catchError(err => {
        if(err && err.status === 404){
          return this._http.get<IProductsRes>(environment.API_URL + `products/${id}`);
        }
        return of({ message: 'error', data: [] } as IProductsRes);
      })
    );
  }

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
