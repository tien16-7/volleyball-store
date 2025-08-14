import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditing = false;
  productId: number | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0)]],
      originalPrice: [0, [Validators.required, Validators.min(0)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      categoryId: [null, Validators.required],
      subcategoryId: [null, Validators.required],
      image: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      rating: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
      brand: ['', Validators.required],
      origin: ['', Validators.required],
      weight: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Kiểm tra nếu có productId trên URL thì là edit mode
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditing = true;
      this.productId = +id;
      this.loadProduct(this.productId);
    }
  }

  loadProduct(id: number) {
    this.isLoading = true;
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Lỗi khi tải thông tin sản phẩm:', error);
        alert('Không thể tải thông tin sản phẩm');
        this.isLoading = false;
        this.router.navigate(['/quan-ly/san-pham']);
      }
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      this.isLoading = true;
      if (this.isEditing && this.productId) {
        // Cập nhật sản phẩm
        const updatedProduct = { ...this.productForm.value, id: this.productId };
        this.productService.capNhatSanPham(updatedProduct).subscribe({
          next: () => {
            alert('Cập nhật sản phẩm thành công!');
            this.router.navigate(['/quan-ly/san-pham']);
          },
          error: (error) => {
            console.error('Lỗi khi cập nhật sản phẩm:', error);
            alert('Có lỗi xảy ra khi cập nhật sản phẩm');
            this.isLoading = false;
          }
        });
      } else {
        // Thêm sản phẩm mới
        this.productService.themSanPham(this.productForm.value).subscribe({
          next: () => {
            alert('Thêm sản phẩm thành công!');
            this.router.navigate(['/quan-ly/san-pham']);
          },
          error: (error) => {
            console.error('Lỗi khi thêm sản phẩm:', error);
            alert('Có lỗi xảy ra khi thêm sản phẩm');
            this.isLoading = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched(this.productForm);
    }
  }

  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.productForm.get(controlName);
    if (control?.errors && control.touched) {
      if (control.errors['required']) return 'Trường này là bắt buộc';
      if (control.errors['minlength']) 
        return `Tối thiểu ${control.errors['minlength'].requiredLength} ký tự`;
      if (control.errors['min']) 
        return `Giá trị tối thiểu là ${control.errors['min'].min}`;
      if (control.errors['max']) 
        return `Giá trị tối đa là ${control.errors['max'].max}`;
    }
    return '';
  }

  onCancel() {
    this.router.navigate(['/quan-ly/san-pham']);
  }
}
