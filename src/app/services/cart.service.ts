import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>([]);
  private cartCountSubject = new BehaviorSubject<number>(0);

  constructor() {}

  getCartItems(): Observable<any[]> {
    return this.cartSubject.asObservable();
  }

  getCartCount(): Observable<number> {
    return this.cartCountSubject.asObservable();
  }

  addToCart(product: Product) {
    const existingItem = this.cartItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
      if (existingItem.quantity > product.stock) {
        existingItem.quantity = product.stock;
      }
    } else {
      this.cartItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        stock: product.stock
      });
    }
    
    this.cartSubject.next([...this.cartItems]);
    this.updateCartCount();
  }

  increaseQuantity(productId: number) {
    const item = this.cartItems.find(item => item.productId === productId);
    if (item && item.quantity < item.stock) {
      item.quantity += 1;
      this.cartSubject.next([...this.cartItems]);
      this.updateCartCount();
    }
  }

  decreaseQuantity(productId: number) {
    const item = this.cartItems.find(item => item.productId === productId);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
      this.cartSubject.next([...this.cartItems]);
      this.updateCartCount();
    }
  }

  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter(item => item.productId !== productId);
    this.cartSubject.next([...this.cartItems]);
    this.updateCartCount();
  }

  private updateCartCount() {
    const count = this.cartItems.reduce((total, item) => total + item.quantity, 0);
    this.cartCountSubject.next(count);
  }

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next([]);
    this.cartCountSubject.next(0);
  }
} 