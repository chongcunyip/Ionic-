import { Component, OnInit } from '@angular/core';
import { CartServices } from '../services/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false
})
export class CartPage implements OnInit {




  constructor(private cartService: CartServices) { }

  cartItems: any[] = [];

  ngOnInit() {
    this.cartItems = this.cartService.getCart();
  }

  get totalPieces() {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  get totalPrice() {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  increase(item: any) {
    item.quantity++;
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    }
    else {
      this.cartItems = this.cartItems.filter(cartItems => cartItems.id !== item.id);
    }
  }
}
