import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

export interface Products {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
}

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false
})
export class ProductPage implements OnInit {

  // 横向分类
  categories = ['Fruit Tea', 'Matcha', 'Coffee', 'Tea'];
  activeCategory = 'Fruit Tea';


  recommendedProducts: Products[] = [
    { id: 'r1', categoryId: 'Fruit Tea', title: 'Iced Lemon Tea', description: 'Classic citrus refresher', price: 5, image: '/assets/Iced-Tea-PNG-Photos.png', quantity: 0 },
    { id: 'r2', categoryId: 'Fruit Tea', title: 'Ocean Breeze', description: 'Tropical summer escape', price: 12, image: 'assets/OIP-removebg-preview.png', quantity: 0 },
    { id: 'r3', categoryId: 'Fruit Tea', title: 'Rose tea', description: 'Signature product', price: 28, image: '/assets/OIP__1_-removebg-preview.png', quantity: 0 }
  ];


  regularProducts: Products[] = [
    { id: 'p1', categoryId: 'Recommend', title: 'Lemon Tea', description: 'Cool summer event', price: 10, image: '/assets/lemon tea.png', quantity: 0 },
    { id: 'p2', categoryId: 'Recommend', title: 'Marble Iced Latte', description: 'Bold espresso meets creamy milk', price: 32, image: '/assets/coffree-removebg-preview.png', quantity: 0 },
    { id: 'p3', categoryId: 'Recommend', title: 'Bruce Coffee', description: 'Signature product', price: 18, image: '/assets/OIP__1_-removebg-preview.png', quantity: 0 }
  ];

  constructor(private router: Router) { }

  ngOnInit() {
  }

  changeCategory(cat: string) {
    this.activeCategory = cat;
  }

  gotoDetails(productItem: Products) {
    this.router.navigate(['/productdetails'], {
      state: { product: productItem }
    })
  }
}
