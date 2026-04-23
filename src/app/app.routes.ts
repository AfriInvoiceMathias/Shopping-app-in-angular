import { Routes } from '@angular/router';
import { CheckoutPageComponent } from './checkout-page/checkout-page.component';
import { ShoppingPageComponent } from './shopping-page/shopping-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ShoppingPageComponent,
  },
  {
    path: 'checkout',
    component: CheckoutPageComponent,
  },
];
