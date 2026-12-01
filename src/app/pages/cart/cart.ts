
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartItems: { id: string; qty: number }[] = [];

  constructor(
    public shop: ShopService,
    private notification: NotificationService
  ) {
    this.loadCart();
  }

  // Load cart items
  loadCart(): void {
    this.cartItems = this.shop.getCart();
  }

  // Handle image loading errors
  onImageError(event: Event, fallback: string): void {
    const image = event.target as HTMLImageElement;

    // Prevent repeated fallback attempts
    if (image.src !== fallback) {
      image.src = fallback;
    }
  }

  // Increase product quantity
  increaseQuantity(id: string, quantity: number): void {
    if (quantity >= 10) {
      this.notification.show('Maximum quantity is 10');
      return;
    }

    this.shop.updateCartQuantity(id, quantity + 1);
    this.loadCart();
  }

  // Decrease product quantity
  decreaseQuantity(id: string, quantity: number): void {
    if (quantity <= 1) {
      this.removeItem(id);
      return;
    }

    this.shop.updateCartQuantity(id, quantity - 1);
    this.loadCart();
  }

  // Remove product from cart
  removeItem(id: string): void {
    this.shop.removeFromCart(id);
    this.loadCart();

    this.notification.show('Product removed from bag');
  }

  // Calculate subtotal
  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => {
      const product = this.shop.getProductById(item.id);

      return total + (product ? product.price * item.qty : 0);
    }, 0);
  }

  // Calculate total
  getTotal(): number {
    return this.getSubtotal();
  }

}
