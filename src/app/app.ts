
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toast } from './components/toast/toast';
import { ShopService } from './services/shop';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Toast, Footer, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  products: any;

  constructor(public shop: ShopService) {
    this.shop.clearCartAndWishlistOnStart();
    const products = shop.getProducts();
    this.products = Array.isArray(products) ? products.slice(0, 8) : [];
  }

  // Add product to cart
  addToCart(id: string): void {
    this.shop.addToCart(id);
    alert('Product added to cart successfully!');
  }

  // Add or remove product from wishlist
  toggleWishlist(id: string): void {
    this.shop.toggleWishlist(id);
    alert('Wishlist updated!');
  }
}
