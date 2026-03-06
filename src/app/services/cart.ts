import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartServices {
  private cartItems: any[] = [];

  private myOrders: any[] = []; //存放成功付款订单

  constructor() { }

  getCart() {
    return this.cartItems;
  }

  addProduct(product: any) {
    let added = false;

    let qtyToAdd = product.quantity || 1;

    for (let p of this.cartItems) {
      if (
        p.name === (product.title || product.name) &&
        p.remark === product.remark &&
        JSON.stringify(p.selectedOptions) === JSON.stringify(product.selectedOptions)
      ) {
        p.quantity += qtyToAdd;
        added = true;
        break;
      }
    }

    if (!added) {
      this.cartItems.push({
        id: product.id || new Date().getTime(),
        name: product.title || product.name,
        subtitle: product.subtitle || 'Signature product',
        price: product.price,
        image: product.image,
        bg: product.bg || '#8cc63f',
        remark: product.remark || '',//  把备注存进购物车数组里
        selectedOptions: product.selectedOptions || [],
        quantity: qtyToAdd
      });
    }
  }
  decreaseProduct(product: any) {
    for (let [index, p] of this.cartItems.entries()) {
      if (p.id === product.id) {
        p.quantity -= 1;

        if (p.quantity === 0) {
          this.cartItems.splice(index, 1);
        }
      }
    }
  }

  getTotalPrice(): number {
    let total = 0;
    for (let item of this.cartItems) {
      total += (item.price * item.quantity);
    }

    return total;
  }

  clearCart() {
    this.cartItems.length = 0;
  }

  addOrder(order: any) {
    this.myOrders.unshift(order);
  }

  getOrders() {
    return this.myOrders;
  }
}
