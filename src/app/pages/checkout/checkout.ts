
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  name = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  state = '';
  pincode = '';
  payment = 'Cash on Delivery';
  paymentMethod: string | undefined;

  constructor(
    public shop: ShopService,
    private notification: NotificationService,
    private router: Router
  ) {}

  get cartItems(): ReturnType<ShopService['getCart']> {
    return this.shop.getCart();
  }

  get total(): number {
    return this.cartItems.reduce((sum, item) => {
      const product = this.shop.getProductById(item.id);

      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) {
      this.notification.show('Your bag is empty');
      this.router.navigate(['/cart']);
      return;
    }

    if (
      !this.name.trim() ||
      !this.email.trim() ||
      !this.phone.trim() ||
      !this.address.trim() ||
      !this.city.trim() ||
      !this.state.trim() ||
      !this.pincode.trim()
    ) {
      this.notification.show('Please complete all delivery details');
      return;
    }

    const orderId = this.shop.placeOrder({
      name: this.name.trim(),
      email: this.email.trim(),
      phone: this.phone.trim(),
      address: this.address.trim(),
      city: this.city.trim(),
      state: this.state.trim(),
      pincode: this.pincode.trim(),
      payment: this.paymentMethod ?? this.payment
    });

    this.notification.show('Order placed successfully');

    this.router.navigate(['/success'], {
      queryParams: { orderId }
    });
  }

}
