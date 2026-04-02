import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

  addToCart(product: Product, quantity: number): void {
    const currentItems = this.getCartItems();
    const existingIndex = currentItems.findIndex(item => item.product.id === product.id);

    if (existingIndex >= 0) {
      const updated = [...currentItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItemsSubject.next(updated);
    } else {
      this.cartItemsSubject.next([...currentItems, { product, quantity }]);
    }
  }

  removeFromCart(productId: number): void {
    const updated = this.getCartItems().filter(item => item.product.id !== productId);
    this.cartItemsSubject.next(updated);
  }

  updateQuantity(productId: number, quantity: number): void {
    const updated = this.getCartItems().map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.cartItemsSubject.next(updated);
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
  }

  getCartTotal(): number {
    return this.getCartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  getCartCount(): number {
    return this.getCartItems().reduce((sum, item) => sum + item.quantity, 0);
  }
}
