import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ShopListItem } from './model/shop-list-item';
import { ShopListItems } from './shop-list.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './shopping-page.component.html',
  styleUrl: './shopping-page.component.css',
})
export class ShoppingPageComponent {
  title = 'A shopping app built in angular';

  ShopListItems: ShopListItem[] = ShopListItems;

  visibleItems = 6;

  cart: any[] = [];

  cartCarouselIndex = 0;

  isCartOpen = false;

  carouselIndex = 0;

  get cartImages() {
    return this.cart.map((item) => item.url);
  }

  get displayedItems() {
    return this.ShopListItems.slice(0, this.visibleItems);
  }

  get totalCartItems() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  get totalPrice() {
    return this.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  }

  constructor(private router: Router) {}

  addToCart(item: any) {
    const found = this.cart.find((x) => x.id === item.id);

    if (found) {
      found.qty += 1;
    } else {
      this.cart.push({ ...item, qty: 1 });
    }
  }

  increase(item: any) {
    item.qty++;
  }

  decrease(item: any) {
    if (item.qty > 1) {
      item.qty--;
    } else {
      this.remove(item.id);
    }
  }

  remove(id: number) {
    this.cart = this.cart.filter((item) => item.id !== id);
  }

  seeMore() {
    this.visibleItems += 6;
  }

  openCart() {
    this.isCartOpen = true;
    this.cartCarouselIndex = 0;
  }

  closeCart() {
    this.isCartOpen = false;
  }

  nextCartImage() {
    if (this.cart.length === 0) return;

    this.cartCarouselIndex = (this.cartCarouselIndex + 1) % this.cart.length;
  }

  prevCartImage() {
    if (this.cart.length === 0) return;

    this.cartCarouselIndex =
      (this.cartCarouselIndex - 1 + this.cart.length) % this.cart.length;
  }

  checkout() {
    console.log('checkout clicked');
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.router.navigate(['/checkout']);
  }
}
