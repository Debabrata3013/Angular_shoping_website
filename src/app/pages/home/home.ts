
import { Component , AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../services/shop';
import { NotificationService } from '../../services/notification';
import Typed from 'typed.js';

@Component({  
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {


  private typed: Typed | undefined;

ngAfterViewInit(): void {

    this.typed = new Typed('#myText', {
        strings: [
            'Smartphones',
            'Refrigerators',
            'Televisions',
            'Laptops',
            'Headphones'
        ],

        typeSpeed: 50,
        backSpeed: 50,
        backDelay: 1000,
        loop: true
    });

}

ngOnDestroy(): void {
    this.typed?.destroy();
}

  products: ReturnType<ShopService['getProducts']>;

  constructor(public shop: ShopService, private notification: NotificationService) {
    this.products = this.shop.getProducts().slice(0, 8);
  }

  addToCart(id: string): void {
    this.shop.addToCart(id);
    this.notification.show('Added to your bag');
  }

  toggleWishlist(id: string): void {
    const saved = this.shop.toggleWishlist(id);
    this.notification.show(saved ? 'Added to wishlist' : 'Removed from wishlist');
  }
}