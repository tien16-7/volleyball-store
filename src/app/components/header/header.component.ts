import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/auth.model';
import { CartService } from '../../services/cart.service';

  @Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  searchQuery: string = '';
  currentLanguage: string = 'vi';
  cartItemCount: number = 0;
  isMobileMenuOpen: boolean = false;
  activeDropdown: string | null = null;
  isUserMenuOpen = false;
  currentUser: User | null = null;

  // Banner 
  bannerTexts = [
    'Muốn smash bóng như tuyển thủ? "Click" để bắt đầu tập luyện!',
    'Miễn phí giao bóng & sân cho đơn đăng ký từ 500k',
    'Giảm 20% cho thành viên mới gia nhập câu lạc bộ bóng chuyền'
    
  ];
  currentBanner = 0;

  constructor(public authService: AuthService, private cartService: CartService) {
    // Subscribe để lắng nghe thay đổi của user
    this.authService.currentUser$.subscribe(
      user => this.currentUser = user
    );
    // tự động xoay banner mỗi 5 giây
    setInterval(() => {
      this.nextBanner();
    }, 5000);
  }

  ngOnInit() {
    // Đăng ký theo dõi số lượng sản phẩm trong giỏ hàng
    this.cartService.getCartCount().subscribe(count => {
      this.cartItemCount = count;
    });
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      
    }
  } 

  toggleLanguage() {
    this.currentLanguage = this.currentLanguage === 'vi' ? 'en' : 'vi';
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  showDropdown(menu: string) {
    this.activeDropdown = menu;
  }

  hideDropdown(menu: string) {
    // thêm thời gian chờ để tránh hiện tượng blink
    setTimeout(() => {
      if (this.activeDropdown === menu) {
        this.activeDropdown = null;
      }
    }, 100);
  }

  prevBanner() {
    this.currentBanner = this.currentBanner === 0 
      ? this.bannerTexts.length - 1 
      : this.currentBanner - 1;
  }

  nextBanner() {
    this.currentBanner = (this.currentBanner + 1) % this.bannerTexts.length;
  }

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  // Thêm method để đóng menu khi click ra ngoài
  closeUserMenu() {
    this.isUserMenuOpen = false;
  }

  logout() {
    this.authService.logout();
  }
}