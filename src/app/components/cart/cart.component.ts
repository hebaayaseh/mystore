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
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, event: Event): void {
    const input = event.target as HTMLSelectElement;
    const qty = parseInt(input.value, 10);
    if (qty > 0) {
      this.cartService.updateQuantity(productId, qty);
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
