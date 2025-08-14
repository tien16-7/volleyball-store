import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  cartCount: number = 0;
  subtotal: number = 0;
  shippingFee: number = 30000; // Phí ship cố định
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });

    this.cartService.getCartCount().subscribe(count => {
      this.cartCount = count;
    });
  }

  increaseQuantity(productId: number) {
    this.cartService.increaseQuantity(productId);
    this.calculateTotal();
  }

  decreaseQuantity(productId: number) {
    this.cartService.decreaseQuantity(productId);
    this.calculateTotal();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
    this.calculateTotal();
  }

  clearCart() {
    this.cartService.clearCart();
    this.calculateTotal();
  }

  private calculateTotal() {
    this.subtotal = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.total = this.subtotal + this.shippingFee;
  }
} 