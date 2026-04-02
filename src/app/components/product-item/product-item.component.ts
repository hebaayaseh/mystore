import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<{ product: Product; quantity: number }>();

  selectedQuantity = 1;

  onQuantityChange(value: string): void {
    this.selectedQuantity = parseInt(value, 10);
  }

  onAddToCart(): void {
    this.addToCart.emit({ product: this.product, quantity: this.selectedQuantity });
    this.selectedQuantity = 1;
  }

  get categoryLabel(): string {
    return this.product.category.charAt(0).toUpperCase() + this.product.category.slice(1);
  }
}
