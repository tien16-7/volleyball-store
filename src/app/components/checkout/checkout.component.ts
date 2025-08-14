import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'          
})
export class CheckoutComponent implements OnInit {
  checkoutForm: FormGroup;                               
  cartItems: any[] = [];
  subtotal = 0;
  shippingFee = 30000;
  total = 0;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      note: ['']
    });
  }

  ngOnInit() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.updateTotals();
    });
  }

  private updateTotals() {
    this.subtotal = this.cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    this.total = this.subtotal + this.shippingFee;
  }

  placeOrder() {
    if (this.checkoutForm.valid && this.cartItems.length > 0) {
      const order = {
        customerInfo: this.checkoutForm.value,
        items: this.cartItems,
        subtotal: this.subtotal,
        shippingFee: this.shippingFee,
        total: this.total,
        orderDate: new Date()
      };

      // Here you would typically send the order to your backend
      console.log('Order placed', order);
      
      // Clear the cart after successful order
      this.cartService.clearCart();
      
      // Redirect to a success page or home
      this.router.navigate(['/order-success']);
    }
  }
} 