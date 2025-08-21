// categroy.component.ts
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../servies/cart.service';

@Component({
  selector: 'app-categroy',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor, AsyncPipe],
  templateUrl: './categroy.component.html',
  styleUrls: ['./categroy.component.css']
})
export class CategroyComponent {
  cartProducts$ = this.cartService.cartProducts$;

  constructor(private cartService: CartService) {}

  increaseQuantity(product: any) {
    this.cartService.increaseQuantity(product);
  }

  decreaseQuantity(product: any) {
    if (product.quantity > 1) {
      this.cartService.decreaseQuantity(product);
    }
  }

  removeFromCart(index: number) {
    this.cartService.removeFromCart(index);
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

checkout() {
  // هنا بتحطه لينك البوابة الدفع (مثلاً Stripe, PayPal, MyFatoorah ...)
  window.location.href = "https://buy.stripe.com/test_123456789"; 
}

}
