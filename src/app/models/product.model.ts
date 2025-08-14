// Interface chung cho sản phẩm
export interface Product {
  id?: number;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  stock: number;
  rating: number;
  categoryId: number;
  subcategoryId: number;
  brand: string;
  origin: string;
  weight: string;
  
  // Các trường tùy chọn
  reviewCount?: number;   
  size?: string;        
  ageRange?: string;    
  storage?: string;     
}

// Interface cho item trong giỏ hàng
export interface CartItem {
  id?: number;
  userId: number;
  productId: number;
  quantity: number;
  name: string;
  price: number;
  image: string;
} 