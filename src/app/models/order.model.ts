import { CartItem } from './cart-item.model';

export interface Order {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  items: CartItem[];
  total: number;
  orderDate: Date;
  orderNumber: string;
}
