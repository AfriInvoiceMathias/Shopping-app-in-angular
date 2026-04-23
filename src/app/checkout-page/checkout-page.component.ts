import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.css',
})
export class CheckoutPageComponent {
  cart = JSON.parse(localStorage.getItem('cart') || '[]');

  name = '';
  address = '';
  phone = '';
  discount = '';

  get subtotal() {
    return this.cart.reduce(
      (sum: number, item: any) => sum + item.qty * item.price,
      0,
    );
  }

  get total() {
    return this.discount === 'SAVE10' ? this.subtotal * 0.9 : this.subtotal;
  }
}
