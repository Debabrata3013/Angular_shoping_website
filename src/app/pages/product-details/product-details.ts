
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ShopService, Product } from '../../services/shop';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  product: Product | undefined;

  constructor(
    public shop: ShopService,
    private route: ActivatedRoute,
    private notification: NotificationService,
    private router: Router
  ) {

    this.route.queryParamMap.subscribe(params => {

      const id = params.get('id');

      if (id) {
        this.product = this.shop.getProductById(id);
      } else {
        this.product = undefined;
      }

    });

  }

  // Add to Bag
  addToCart(): void {

    if (!this.product) return;

    const cart = this.shop.getCart();

    const alreadyAdded = cart.some(
      item => item.id === this.product!.id
    );

    if (alreadyAdded) {
      this.notification.show('Item already added to your bag');
      return;
    }

    this.shop.addToCart(this.product.id, 1);

    this.notification.show('Added to your bag');

  }

  // Wishlist
  toggleWishlist(): void {

    if (!this.product) return;

    const saved = this.shop.toggleWishlist(this.product.id);

    this.notification.show(
      saved ? 'Added to wishlist' : 'Removed from wishlist'
    );

  }

  // Buy Now
  buyNow(): void {

    if (!this.product) return;

    const cart = this.shop.getCart();

    const alreadyAdded = cart.some(
      item => item.id === this.product!.id
    );

    if (!alreadyAdded) {
      this.shop.addToCart(this.product.id, 1);
    }

    this.router.navigate(['/cart']);

  }

}
