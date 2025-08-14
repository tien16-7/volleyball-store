import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model'; // Chỉ import Product
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  relatedProducts: Product[] = [];
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadProduct(id);
    });
  }

  loadProduct(id: number) {
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = product;
        if (product?.categoryId) {
          this.loadRelatedProducts(product.categoryId, product.id || 0);
        }
      },
      error: (error) => {
        console.error('Lỗi khi tải sản phẩm:', error);
      }
    });
  }

  loadRelatedProducts(categoryId: number, currentProductId: number) {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.relatedProducts = products
          .filter(p => p.categoryId === categoryId && p.id !== currentProductId)
          .slice(0, 4);
      },
      error: (error) => {
        console.error('Lỗi khi tải sản phẩm liên quan:', error);
      }
    });
  }

  increaseQuantity() {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  calculateDiscount(): number {
    if (this.product?.originalPrice && this.product?.price) {
      return Math.round(
        ((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100
      );
    }
    return 0;
  }

  addToCart() {
    if (this.product) {
      const productToAdd = {
        ...this.product,
        quantity: this.quantity
      };
      this.cartService.addToCart(productToAdd);
      alert('Đã thêm sản phẩm vào giỏ hàng!');
    }
  }

  buyNow() {
    if (this.product) {
      const productToAdd = {
        ...this.product,
        quantity: this.quantity
      };
      this.cartService.addToCart(productToAdd);
      this.router.navigate(['/checkout']);
    }
  }

  addRelatedToCart(relatedProduct: Product) {
    const productToAdd = {
      ...relatedProduct,
      quantity: 1
    };
    this.cartService.addToCart(productToAdd);
    alert('Đã thêm sản phẩm vào giỏ hàng!');
  }
} 