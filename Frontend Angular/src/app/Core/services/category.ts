import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ICategory, ICategoryRes } from '../models/category';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Category {
  private apiURL=environment.API_URL+"category/";

  private selectedFile!: File;

  constructor(private _http:HttpClient){}

  onFileSelect(e: any) {
    this.selectedFile = e.target.files[0];
  }

  createCategory(categoryForm:ICategory){
    const token = localStorage.getItem('token');

    if(!token) {
      throw new Error('No authentication token found');
    }

    // Validate that file was selected
    if(!this.selectedFile) {
      throw new Error('No file selected');
    }

    const fd = new FormData();

    fd.append('name', categoryForm.name);
    fd.append('parent', categoryForm.parent.toString());
    fd.append('imgURL', this.selectedFile, this.selectedFile.name);

    // Create a new HttpRequest with custom headers
    const options = {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };

    return this._http.post<ICategoryRes>(this.apiURL, fd, options).pipe(tap((res)=>{
      return res;
    }))
  }

  // updateCategory(categoryForm:ICategory, id:string){
  //   const token = localStorage.getItem('token');

  //   if(!token) {
  //     throw new Error('No authentication token found');
  //   }

  //   const fd = new FormData();

  //   fd.append('name', categoryForm.name);
  //   fd.append('parent', categoryForm.parent.toString());
  //   // fd.append('imgURL', this.selectedFile, this.selectedFile.name);

  //   if(this.selectedFile) {
  //     fd.append('imgURL', this.selectedFile);
  //   }

  //   return this._http.put<ICategoryRes>(this.apiURL + id, fd, {
  //     headers: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   }).pipe(tap((res)=>{
  //     return res;
  //   }))
  // }

  getMainCategories(){
    return this._http.get<ICategoryRes>(this.apiURL+"main");
  }

  getSubCategories(parentId:string){
    return this._http.get<ICategoryRes>(this.apiURL+`sub/${parentId}`);
  }


  deleteCategory(id:string){
    const token = localStorage.getItem('token');

    if(!token) {
      throw new Error('No authentication token found');
    }

    return this._http.delete<ICategoryRes>(this.apiURL + id, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
}
