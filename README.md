# MyStore — Angular E-Commerce Application

A fully-featured single-page e-commerce application built with **Angular 17**, demonstrating components, services, routing, reactive forms, and HTTP data fetching.

---

## Features

- **Product List Page** — Browse all products fetched from a local JSON file via `HttpClient`. Filter by category. Add items to cart with quantity selection.
- **Product Details Page** — View full product info (name, photo, price, description, stock). Adjust quantity and add to cart.
- **Shopping Cart** — Review cart items, update quantities, remove items, and see running total.
- **Checkout Form** — Reactive form with full validation (required fields, email format, card number format, expiry, CVV, postal code).
- **Order Confirmation Page** — Success page showing order number, items, shipping address, masked payment info, and estimated delivery.

---

## Tech Stack

| Concern | Implementation |
|---|---|
| Framework | Angular 17 |
| Styling | SCSS (component-scoped) |
| Forms | Reactive Forms (`FormBuilder`, `Validators`) |
| HTTP | `HttpClient` → `assets/data.json` |
| State sharing | `CartService` with `BehaviorSubject` |
| Routing | `AppRoutingModule` with `<router-outlet>` |
| Component comm. | `@Input()` / `@Output()` + `EventEmitter` |

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/              # Sticky nav with live cart badge
│   │   ├── product-list/        # Main page — grid + category filters
│   │   ├── product-item/        # Card component (@Input product, @Output addToCart)
│   │   ├── product-details/     # Detail page with stepper qty input
│   │   ├── cart/                # Cart page with item management
│   │   ├── checkout/            # Reactive form with validation
│   │   └── order-confirmation/  # Success page
│   ├── models/
│   │   ├── product.model.ts
│   │   ├── cart-item.model.ts
│   │   └── order.model.ts
│   ├── services/
│   │   ├── product.service.ts   # Fetches data.json via HttpClient
│   │   ├── cart.service.ts      # Shared cart state (BehaviorSubject)
│   │   └── order.service.ts     # Stores last order for confirmation page
│   ├── app-routing.module.ts
│   ├── app.module.ts
│   └── app.component.ts
└── assets/
    └── data.json                # Product seed data
```

---

## Installation & Setup

### Prerequisites

- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **npm** v9+
- **Angular CLI** v17+

```bash
npm install -g @angular/cli
```

### Run the Application

```bash
# 1. Clone or unzip the project
cd mystore

# 2. Install dependencies
npm install

# 3. Start the development server
ng serve

# 4. Open in browser
# http://localhost:4200
```

The app will hot-reload automatically on file changes.

### Build for Production

```bash
ng build
# Output in dist/mystore/
```

---

## Angular Concepts Demonstrated

| Concept | Where Used |
|---|---|
| `HttpClient` | `ProductService.getProducts()` |
| `*ngFor` | Product grid, cart items, summary rows |
| `*ngIf` | Loading states, empty states, error states |
| `[(ngModel)]` | Quantity select in `ProductItemComponent` |
| `@Input()` | `product` prop on `ProductItemComponent` |
| `@Output()` + `EventEmitter` | `addToCart` event from `ProductItemComponent` |
| `BehaviorSubject` | `CartService` — shared state across sibling components |
| `RouterModule` | `routerLink`, `routerLinkActive`, `<router-outlet>` |
| `ActivatedRoute` | Reading `:id` param in `ProductDetailsComponent` |
| `ReactiveFormsModule` | `FormBuilder`, `FormGroup`, `Validators` in `CheckoutComponent` |
| `Pipes` | `titlecase` on category names |

---

## Data

Products are loaded from `src/assets/data.json` using Angular's `HttpClient`. Each product conforms to the `Product` interface:

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  url: string;        // image URL
  category: string;
  quantity: number;   // stock
}
```

---

## License

Built for the Udacity Angular Nanodegree final project.
