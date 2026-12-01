
import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ShopService } from '../../services/shop';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './success.html',
  styleUrl: './success.css'
})
export class Success {

  order: any = null;

  constructor(
    public shop: ShopService,
    private route: ActivatedRoute
  ) {
    const orderId = this.route.snapshot.queryParamMap.get('orderId');

    const lastOrder = this.shop.getLastOrder();

    if (lastOrder && lastOrder.orderId === orderId) {
      this.order = lastOrder;
    }
  }

}

