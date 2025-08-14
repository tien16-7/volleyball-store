import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
// import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import {RouterModule} from '@angular/router';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  fashionableProducts: Product[] = [];
  wealthyProducts: Product[] = [];
  currentPage = {
    regular: 0,
    fashionable: 0,
    wealthy: 0
  };
  itemsPerPage = 6;
  isLoading = false;
  error: string | null = null;
  selectedProduct: Product | null = null;
  showQuickView: boolean = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.error = null;
    
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products.filter(p => 
          p.subcategoryId === 1 || p.subcategoryId === 2 || p.subcategoryId === 3 || p.subcategoryId === 4
        ); 
        
        this.fashionableProducts = products.filter(p => 
          p.subcategoryId === 5 || p.subcategoryId === 7
        ); 
        
        this.wealthyProducts = products.filter(p => 
          p.subcategoryId === 6 || p.subcategoryId === 8
        ); 
        
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Không thể tải sản phẩm. Vui lòng thử lại sau.';
        this.isLoading = false;
      }
    });
  }

  getDisplayedProducts(category: 'regular' | 'fashionable' | 'wealthy'): Product[] {
    let products: Product[];
    let currentPage: number;

    switch(category) {
      case 'fashionable':
        products = this.fashionableProducts;
        currentPage = this.currentPage.fashionable;
        break;
      case 'wealthy':
        products = this.wealthyProducts;
        currentPage = this.currentPage.wealthy;
        break;
      default:
        products = this.products;
        currentPage = this.currentPage.regular;
    }
    // tính tổng số sản phẩm
    const totalProducts = products.length;
    const start = currentPage;
    const itemsToShow = Math.min(this.itemsPerPage, totalProducts);
    
    const result = [];
    for (let i = 0; i < itemsToShow; i++) {
      const index = (start + i) % totalProducts;
      result.push(products[index]);
    }
    
    return result;
  }

  getTotalPages(category: 'regular' | 'fashionable' | 'wealthy'): number {
    let products: Product[];
    switch(category) {
      case 'fashionable':
        products = this.fashionableProducts;
        break;
      case 'wealthy':
        products = this.wealthyProducts;
        break;
      default:
        products = this.products;
    }
    return products.length;
  }

  nextPage(category: 'regular' | 'fashionable' | 'wealthy') {
    let totalProducts: number;
    switch(category) {
      case 'fashionable':
        totalProducts = this.fashionableProducts.length;
        break;
      case 'wealthy':
        totalProducts = this.wealthyProducts.length;
        break;
      default:
        totalProducts = this.products.length;
    }

    this.currentPage[category] = (this.currentPage[category] + 1) % totalProducts;
  }

  prevPage(category: 'regular' | 'fashionable' | 'wealthy') {
    let totalProducts: number;
    switch(category) {
      case 'fashionable':
        totalProducts = this.fashionableProducts.length;
        break;
      case 'wealthy':
        totalProducts = this.wealthyProducts.length;
        break;
      default:
        totalProducts = this.products.length;
    }

    this.currentPage[category] = (this.currentPage[category] - 1 + totalProducts) % totalProducts;
  }

  formatPrice(price: number): string {
    return price.toLocaleString('vi-VN');
  }

  getImageUrl(image: string): string {
    if (!image) {
      return 'assets/images/products/default-product.jpg';
    }

    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }

    if (image.startsWith('/assets')) {
      return image;
    }

    return `assets/images/${image}`;
  }

  handleImageError(event: any) {
    event.target.src = 'assets/images/products/default-product.jpg';
    event.target.classList.add('error-image');
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  addToWishlist(product: Product) {
    console.log('Added to wishlist:', product);
  }

  viewProduct(product: Product) {
    this.router.navigate(['/san-pham', product.id]); 
  }

  buyNow(product: Product) {
    this.cartService.addToCart(product);
    this.router.navigate(['/checkout']);
  }

  quickView(product: Product) {
    this.selectedProduct = product;
    this.showQuickView = true;
    console.log('Quick view:', product);
  }

  closeQuickView() {
    this.showQuickView = false;
    this.selectedProduct = null;
  }
}