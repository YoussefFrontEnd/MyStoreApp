import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartProducts: any[] = [];

  private cartProductsSubject = new BehaviorSubject<any[]>([]);
  cartProducts$: Observable<any[]> = this.cartProductsSubject.asObservable();

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$: Observable<number> = this.cartCountSubject.asObservable();

  constructor() {
    if (typeof window !== 'undefined') {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        this.cartProducts = JSON.parse(storedCart);
        this.updateCart();
      }
    }
  }

  private updateCart() {
    this.cartProductsSubject.next([...this.cartProducts]);
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    }
    this.cartCountSubject.next(this.getCartCount());
  }

  private getCartCount(): number {
    return this.cartProducts.reduce((acc, item) => acc + (item.quantity || 1), 0);
  }

  addToCart(product: any) {
    const existing = this.cartProducts.find(p => p.id === product.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      this.cartProducts.push({ ...product, quantity: 1 });
    }
    this.updateCart();
  }

  removeFromCart(index: number) {
    this.cartProducts.splice(index, 1);
    this.updateCart();
  }

  increaseQuantity(product: any) {
    const p = this.cartProducts.find(p => p.id === product.id);
    if (p) {
      p.quantity = (p.quantity || 1) + 1;
      this.updateCart();
    }
  }

  decreaseQuantity(product: any) {
    const p = this.cartProducts.find(p => p.id === product.id);
    if (p && (p.quantity || 1) > 1) {
      p.quantity = p.quantity - 1;
      this.updateCart();
    }
  }

  getCartProducts(): any[] {
    return [...this.cartProducts];
  }

  getTotal(): number {
    return this.cartProducts.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  }
}
