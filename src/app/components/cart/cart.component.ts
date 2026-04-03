import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
notification = '';
private subscription!: Subscription;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.subscription = this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  removeItem(productId: number): void {
  const item = this.cartItems.find(i => i.product.id === productId);
  if (item) {
    this.notification = `"${item.product.name}" removed from cart.`;
    setTimeout(() => this.notification = '', 3000);
  }
  this.cartService.removeFromCart(productId);
}

updateQuantity(productId: number, quantity: number): void {
  if (quantity > 0) {
    this.cartService.updateQuantity(productId, quantity);
  }
}

  get cartTotal(): number {
    return this.cartService.getCartTotal();
  }

  get cartCount(): number {
    return this.cartService.getCartCount();
  }

  get isEmpty(): boolean {
    return this.cartItems.length === 0;
  }
}
