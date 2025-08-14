import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Thêm import này
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms'; // Thêm FormsModule
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStock: number;
  categories: { [key: string]: number };
}

@Component({
  selector: 'app-product-management',
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css'],
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    FormsModule,
    RouterModule  // Thêm RouterModule vào imports
  ]
})
export class ProductManagementComponent implements OnInit {
  danhSachSanPham: Product[] = [];
  formSanPham: FormGroup;
  dangChinhSua = false;
  sanPhamIdDangChon: number | null = null;
  showModal = false;
  modalTitle = '';
  dashboardStats: DashboardStats = {
    totalProducts: 0,
    totalValue: 0,
    lowStock: 0,
    categories: {}
  };
  searchTerm: string = '';
  filteredProducts: Product[] = [];
  isLoading = false;

  // Thêm getter cho Object
  protected get Object() {
    return Object;
  }

  constructor(
    private productService: ProductService,
    private fb: FormBuilder
  ) {
    this.formSanPham = this.fb.group({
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

  ngOnInit(): void {
    this.taiDanhSachSanPham();
  }

  taiDanhSachSanPham(): void {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (sanPhams) => {
        this.danhSachSanPham = sanPhams;
        this.filteredProducts = sanPhams;
        this.calculateDashboardStats();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Lỗi khi tải danh sách sản phẩm:', error);
        this.isLoading = false;
      }
    });
  }

  calculateDashboardStats(): void {
    this.dashboardStats.totalProducts = this.danhSachSanPham.length;
    this.dashboardStats.totalValue = this.danhSachSanPham.reduce((sum, product) => 
      sum + (product.price * product.stock), 0);
    this.dashboardStats.lowStock = this.danhSachSanPham.filter(product => 
      product.stock < 10).length;

    this.dashboardStats.categories = this.danhSachSanPham.reduce((acc, product) => {
      const category = product.categoryId?.toString() || 'Khác';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
  }

  searchProducts(): void {
    if (!this.searchTerm.trim()) {
      this.filteredProducts = this.danhSachSanPham;
      return;
    }

    const searchTermLower = this.searchTerm.toLowerCase();
    this.filteredProducts = this.danhSachSanPham.filter(product =>
      product.name.toLowerCase().includes(searchTermLower) ||
      product.brand.toLowerCase().includes(searchTermLower)
    );
  }

  // Đổi tên method để khớp với template
  chinhSuaSanPham(sanPham: Product): void {
    this.openModal('edit', sanPham);
  }

  openModal(action: 'add' | 'edit', sanPham?: Product): void {
    this.showModal = true;
    this.dangChinhSua = action === 'edit';
    this.modalTitle = action === 'edit' ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới';
    
    if (action === 'edit' && sanPham) {
      this.sanPhamIdDangChon = sanPham.id!;
      this.formSanPham.patchValue(sanPham);
    } else {
      this.resetForm();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.resetForm();
  }

  onSubmit(): void {
    if (this.formSanPham.valid) {
      if (this.dangChinhSua && this.sanPhamIdDangChon) {
        // Cập nhật sản phẩm
        const sanPhamCapNhat = { 
          ...this.formSanPham.value, 
          id: this.sanPhamIdDangChon 
        };
        this.productService.capNhatSanPham(sanPhamCapNhat).subscribe({
          next: () => {
            alert('Cập nhật sản phẩm thành công!');
            this.taiDanhSachSanPham();
            this.closeModal();
          },
          error: (error) => {
            console.error('Lỗi khi cập nhật sản phẩm:', error);
            alert('Có lỗi xảy ra khi cập nhật sản phẩm!');
          }
        });
      } else {
        // Thêm sản phẩm mới
        const sanPhamMoi = this.formSanPham.value;
        this.productService.themSanPham(sanPhamMoi).subscribe({
          next: () => {
            alert('Thêm sản phẩm thành công!');
            this.taiDanhSachSanPham();
            this.closeModal();
          },
          error: (error) => {
            console.error('Lỗi khi thêm sản phẩm:', error);
            alert('Có lỗi xảy ra khi thêm sản phẩm!');
          }
        });
      }
    } else {
      // Hiển thị lỗi validation
      Object.keys(this.formSanPham.controls).forEach(key => {
        const control = this.formSanPham.get(key);
        if (control?.invalid) {
          control.markAsTouched();
        }
      });
    }
  }

  xoaSanPham(id: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
      this.productService.xoaSanPham(id).subscribe({
        next: () => {
          alert('Xóa sản phẩm thành công!');
          this.taiDanhSachSanPham();
        },
        error: (error) => {
          console.error('Lỗi khi xóa sản phẩm:', error);
          alert('Có lỗi xảy ra khi xóa sản phẩm!');
        }
      });
    }
  }

  resetForm(): void {
    this.dangChinhSua = false;
    this.sanPhamIdDangChon = null;
    this.formSanPham.reset();
  }

  // Thêm phương thức để hiển thị lỗi validation
  getErrorMessage(controlName: string): string {
    const control = this.formSanPham.get(controlName);
    if (control?.errors) {
      if (control.errors['required']) {
        return 'Trường này là bắt buộc';
      }
      if (control.errors['minlength']) {
        return `Tối thiểu ${control.errors['minlength'].requiredLength} ký tự`;
      }
      if (control.errors['min']) {
        return `Giá trị tối thiểu là ${control.errors['min'].min}`;
      }
      if (control.errors['max']) {
        return `Giá trị tối đa là ${control.errors['max'].max}`;
      }
    }
    return '';
  }
} 