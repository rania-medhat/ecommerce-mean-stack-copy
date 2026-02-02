import { Component } from '@angular/core';
import { Product } from '../../Core/services/product';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-products',
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-products.html',
  styleUrl: './manage-products.css',
})
export class ManageProducts {
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private _productservice: Product){}

  onFileSelect(e: any) {
    this._productservice.onFileSelect(e);
  }

  createProduct(productForm: NgForm) {
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';

    if(!productForm.valid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    // Check if file was selected
    if(!this._productservice['selectedFile']) {
      this.errorMessage = 'Please select a product image';
      return;
    }

    this.isLoading = true;

    try {
      this._productservice.createProduct(productForm.value).subscribe({
        next: (res: any) => {
          this.isLoading = false;
          this.successMessage = res.message || 'Product created successfully';
          console.log('Product created:', res);
          productForm.reset();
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
            this.errorMessage = 'Forbidden: You do not have permission to create products';
          } else if (err.status === 400) {
            this.errorMessage = err.error?.message || 'Bad request: Please check your input';
          } else if (err.status === 500) {
            this.errorMessage = 'Server error: ' + (err.error?.error || 'Internal server error');
          } else {
            this.errorMessage = err.error?.message || err.message || 'An error occurred while creating the product';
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
