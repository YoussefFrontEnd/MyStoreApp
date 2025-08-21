import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TestService {

  constructor(private _HttpClient: HttpClient) { }

  private baseUrl: string = 'https://dummyjson.com/products';

  // 1- كل المنتجات
  All(): Observable<any> {
    return this._HttpClient.get(`${this.baseUrl}`);
  }

  // 2- كل الكاتيجوريز
  Categories(): Observable<any> {
    return this._HttpClient.get("https://dummyjson.com/products/categories");
  }

  // 3- منتجات كاتيجوري معين (Dynamic)
  getByCategory(category: string): Observable<any> {
    return this._HttpClient.get(`https://dummyjson.com/products/category/${category}`);
  }

  // 4- تفاصيل منتج معين
  getProductDetails(id: string): Observable<any> {
    return this._HttpClient.get<any>(`${this.baseUrl}/${id}`);
  }

}
