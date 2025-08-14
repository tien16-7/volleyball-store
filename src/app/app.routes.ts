import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { ProductManagementComponent } from './components/product-management/product-management.component';
import { ProductFormComponent } from './components/product-management/product-form/product-form.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Trang chủ
  {
    path: '',
    component: HomeComponent
  },
  
  // Auth routes
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'register',
        component: RegisterComponent
      }
    ]
  },

  // Sản phẩm
  {
    path: 'san-pham',
    children: [
      {
        path: '',
        component: ProductListComponent
      },
      {
        path: ':id',
        component: ProductDetailComponent
      }
    ]
  },

  // Giỏ hàng và thanh toán
  {
    path: 'gio-hang',
    component: CartComponent
  },
  {
    path: 'thanh-toan',
    component: CheckoutComponent
  },

  // Quản lý (Admin)
  {
    path: 'quan-ly',
    canActivate: [adminGuard], // Thêm guard cho route admin
    children: [
      {
        path: 'san-pham',
        component: ProductManagementComponent
      }
    ]
  },
  {
    path: 'quan-ly/san-pham',
    component: ProductManagementComponent
  },
  {
    path: 'quan-ly/san-pham/them',
    component: ProductFormComponent
  },
  {
    path: 'quan-ly/san-pham/sua/:id',
    component: ProductFormComponent
  },

  // Chuyển hướng mặc định
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
