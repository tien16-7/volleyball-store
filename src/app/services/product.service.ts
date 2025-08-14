import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  // Lấy danh sách sản phẩm
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // Lấy chi tiết một sản phẩm
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Thêm sản phẩm mới
  themSanPham(sanPham: Product): Observable<Product> {
    // Lấy danh sách sản phẩm để tìm ID lớn nhất
    return this.getProducts().pipe(
      map(products => {
        // Tìm ID lớn nhất
        const maxId = Math.max(...products.map(p => Number(p.id) || 0));
        // Tạo sản phẩm mới với ID tăng 1
        const newProduct = {
          ...sanPham,
          id: (maxId + 1).toString()
        };
        // Gọi API để thêm sản phẩm
        return this.http.post<Product>(this.apiUrl, newProduct).toPromise();
      }),
      // Chuyển Promise thành Observable
      map(promise => promise as unknown as Product)
    );
  }

  // Cập nhật sản phẩm
  capNhatSanPham(sanPham: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${sanPham.id}`, sanPham);
  }

  // Xóa sản phẩm
  xoaSanPham(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
} 