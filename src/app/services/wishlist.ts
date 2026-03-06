import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: any[] = [];

  constructor() {

    const savedWishlist = localStorage.getItem('app_wishlist');
    if (savedWishlist) {
      this.wishlist = JSON.parse(savedWishlist);
    }
  }

  getWishlist() {
    return this.wishlist;
  }

  toggleWishlist(product: any) {
    const index = this.wishlist.findIndex(item => item.id === product.id);

    if (index > -1) {

      this.wishlist.splice(index, 1);
    } else {

      this.wishlist.push(product);
    }


    localStorage.setItem('app_wishlist', JSON.stringify(this.wishlist));
  }


  isInWishlist(productId: number): boolean {
    return this.wishlist.some(item => item.id === productId);
  }
}