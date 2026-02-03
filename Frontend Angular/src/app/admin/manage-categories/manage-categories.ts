import { Component } from '@angular/core';
import { Category } from '../../Core/services/category';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-categories',
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css',
})
export class ManageCategories {
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private _categoryservice: Category){}

  onFileSelect(e: any) {
    this._categoryservice.onFileSelect(e);
  }

  createCategory(categoryForm: NgForm) {
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';

    if(!categoryForm.valid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    // Check if file was selected
    if(!this._categoryservice['selectedFile']) {
      this.errorMessage = 'Please select a category image';
      return;
    }

    this.isLoading = true;

    try {
      this._categoryservice.createCategory(categoryForm.value).subscribe({
        next: (res: any) => {
          this.isLoading = false;
          this.successMessage = res.message || 'Category created successfully';
          console.log('Category created:', res);
          categoryForm.reset();
          // Clear success message after 3 seconds
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (err: any) => {
          this.isLoading = false;
          console.error('Error details:', err);
          console.error('Error status:', err.status);
          console.error('Error response:', err.error);

          if (err.status === 401) {
            this.errorMessage = 'Unauthorized: Please login again';
          } else if (err.status === 403) {
            this.errorMessage = 'Forbidden: You do not have permission to create Categories';
          } else if (err.status === 400) {
            this.errorMessage = err.error?.message || 'Bad request: Please check your input';
          } else if (err.status === 500) {
            this.errorMessage = 'Server error: ' + (err.error?.error || 'Internal server error');
          } else {
            this.errorMessage = err.error?.message || err.message || 'An error occurred while creating the Category';
          }
        }
      });
    } catch (err: any) {
      this.isLoading = false;
      console.error('Exception:', err);
      this.errorMessage = err.message || 'An unexpected error occurred';
    }
  }
}
