
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService, Product } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist {

  products: Product[] = [];

  constructor(
    public shop: ShopService,
    private notification: NotificationService
  ) {
    this.loadWishlist();
  }

  // Load wishlist products
  loadWishlist(): void {
    const wishlistIds = this.shop.getWishlist();

    this.products = wishlistIds
      .map(id => this.shop.getProductById(id))
      .filter((product): product is Product => product !== undefined);
  }

  // Handle product image loading errors
  onImageError(event: Event, fallback: string): void {
    const image = event.target as HTMLImageElement;

    if (image.src !== fallback) {
      image.src = fallback;
    }
  }

  // Remove product from wishlist
  removeFromWishlist(id: string): void {
    this.shop.toggleWishlist(id);
    this.loadWishlist();

    this.notification.show('Removed from wishlist');
  }

  // Add product to cart
  addToCart(id: string): void {
    this.shop.addToCart(id);

    this.notification.show('Added to your bag');
  }

}
