
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../services/shop';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders {

  orders: any[] = [];

  constructor(public shop: ShopService) {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orders = this.shop.getOrders().reverse();
  }

}
