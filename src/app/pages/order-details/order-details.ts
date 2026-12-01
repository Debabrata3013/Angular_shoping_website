
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../services/shop';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css'
})
export class OrderDetails {

  order: any = null;

  constructor(
    private route: ActivatedRoute,
    public shop: ShopService
  ) {
    const orderId = this.route.snapshot.paramMap.get('orderId');

    if (orderId) {
      this.order = this.shop.getOrderById(orderId);
    }
  }
}

