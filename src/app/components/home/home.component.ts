import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ProductListComponent } from '../product-list/product-list.component';
// import { FooterComponent } from '../footer/footer.component';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

interface Banner {
  id: number;
  image: string;
  title: string;
  description: string;
}


interface Category {
  id: number;
  name: string;
  description: string;
  image: string;
  icon: string;
  productCount: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  banners: Banner[] = [];
  products: Product[] = [];
  newProducts: Product[] = [];
  private autoSlideInterval: any;

  features = [
    {
      icon: 'quality',
      title: 'ĐẢM BẢO CHẤT LƯỢNG',
      description: 'Cam kết 100% chính hãng'
    },
    {
      icon: 'delivery',
      title: 'GIAO HÀNG NHANH CHÓNG',
      description: 'Giao hàng trong 24h'
    },
    {
      icon: 'support',
      title: 'TƯ VẤN NHIỆT TÌNH',
      description: 'Hỗ trợ 24/7'
    },
    {
      icon: 'voucher',
      title: 'VOUCHER HẤP DẪN',
      description: 'Nhiều ưu đãi đặc biệt'
    }
  ];

  featuredCategories: Category[] = [
    {
      id: 1,
      name: 'Bóng',
      description: 'Các loại bóng chuyền chất lượng cao, phù hợp cho tập luyện và thi đấu.',
      image: 'assets/images/bong.webp',
      icon: 'fa-solid fa-volleyball',
      productCount: 20
    },
    {
      id: 2,
      name: 'Giày',
      description: 'Giày thể thao thời trang, êm ái và bền bỉ – phù hợp cho vận động, đi chơi và hằng ngày.',
      image: 'assets/images/giay.webp',
      icon: 'fa-solid fa-person-running',
      productCount: 120
    },
    {
      id: 3,
      name: 'Quần áo',
      description: 'Quần áo thể thao co giãn tốt, thấm hút mồ hôi, lý tưởng cho luyện tập và thi đấu.',
      image: 'assets/images/ao.jpg',
      icon: 'fas fa-tshirt',
      productCount: 200
    },
    {
      id: 4,
      name: 'Bó cổ tay & Bó gối',
      description: 'Hỗ trợ vận động, bảo vệ khớp khi thi đấu',
      image: 'assets/images/bo.jpg',
      icon: 'fa-solid fa-user-shield',
      productCount: 10
    },
    {
      id: 5,
      name: 'Phụ kiện',
      description: 'Phụ kiện thể thao và thời trang như tất, bao tay, băng đô – hoàn thiện phong cách và hiệu suất.',
      image: 'assets/images/category7.jpg',
      icon: 'fas fa-tshirt',
      productCount: 90
    }
    ,
    {
      id: 6,
      name: 'Thực phẩm chức năng cho vận động viên',
      description: 'Bổ sung năng lượng và phục hồi thể lực cho người chơi bóng chuyền',
      image: 'assets/images/thuoc.jpg',
      icon: 'fas fa-capsules',
      productCount: 60
    }
    
  ];

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  ngOnInit() {
   
    this.http.get<Banner[]>('http://localhost:3000/banners')
      .subscribe(banners => {
        this.banners = banners;
      });

    // Lấy tất cả sản phẩm
    this.http.get<Product[]>('http://localhost:3000/products')
      .subscribe(products => {
        this.products = products;
        this.newProducts = products.slice(0, 4); 
      });

    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  private startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 2500);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.banners.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN').format(price);
  }

  addToCart(product: Product) {
    const fullProduct: Product = {
      ...product,
      categoryId: product.categoryId || 1,
      subcategoryId: product.subcategoryId || 1,
      brand: product.brand || '',
      origin: product.origin || '',
      weight: product.weight || ''
    };
    this.cartService.addToCart(fullProduct);
  }
} 