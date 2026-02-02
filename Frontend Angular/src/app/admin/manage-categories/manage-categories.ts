import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Category } from '../../Core/services/category';

@Component({
  selector: 'app-manage-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css',
})
export class ManageCategories {
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private _categoryService: Category){}

  onFileSelect(e: any) {
    this._categoryService.onFileSelect(e);
  }

  createCategory(categoryForm: NgForm) {
    this.errorMessage = '';
    this.successMessage = '';

    if(!categoryForm.valid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    if(!(this._categoryService as any)['selectedFile']){
      this.errorMessage = 'Please select an image';
      return;
    }

    this.isLoading = true;

    this._categoryService.createCategory(categoryForm.value).subscribe({
      next: (res:any)=>{
        this.isLoading = false;
        this.successMessage = res.message || 'Category created successfully';
        categoryForm.reset();
        setTimeout(()=> this.successMessage = '', 3000);
      },
      error: (err:any)=>{
        this.isLoading = false;
        this.errorMessage = err.error?.message || err.message || 'Failed to create category';
      }
    })
  }
}
