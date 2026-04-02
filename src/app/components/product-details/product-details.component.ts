import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  isLoading = true;
  errorMessage = '';
  selectedQuantity = 1;
  added = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.product = products.find(p => p.id === id);
        if (!this.product) {
          this.errorMessage = 'Product not found.';
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load product.';
        this.isLoading = false;
      }
    });
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedQuantity);
      this.added = true;
      setTimeout(() => this.added = false, 2500);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  get categoryLabel(): string {
    return this.product
      ? this.product.category.charAt(0).toUpperCase() + this.product.category.slice(1)
      : '';
  }
}
