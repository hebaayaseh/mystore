import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private lastOrder: Order | null = null;

  setOrder(order: Order): void {
    this.lastOrder = order;
  }

  getLastOrder(): Order | null {
    return this.lastOrder;
  }

  generateOrderNumber(): string {
    return 'ORD-' + Date.now().toString(36).toUpperCase();
  }
}
