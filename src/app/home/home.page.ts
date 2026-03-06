import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {

  categories = ['Fruit Tea', 'Matcha', 'Coffee', 'Milk Tea'];
  activeCategory = 'Tea';

  //存放动画状态的变量
  animationClass = '';

  //记录手指滑动的坐标
  touchStartX = 0;
  touchEndX = 0;

  //准备数据库，存放不同的口味
  allDrinkData: any = {
    'Fruit Tea': {
      themeBg: '#f8fdf3',
      featured: [
        {
          title: 'Iced Lemon Tea',
          subtitle: 'Classic citrus refresher',
          price: '5.00',
          image: '/assets/Iced-Tea-PNG-Photos.png',
          cardBackground: 'linear-gradient(135deg, #fde047, #f59e0b)'
        },
        {
          title: 'Ocean Breeze',
          subtitle: 'Tropical summer escape',
          price: '12.00',
          image: 'assets/OIP-removebg-preview.png',
          cardBackground: 'linear-gradient(135deg, #67e8f9, #06b6d4)'
        }
      ],
      products: [
        {
          name: 'Iced Lemon Tea', image: '/assets/Iced-Tea-PNG-Photos.png', background: 'linear-gradient(135deg, #fde047, #f59e0b)'
        },
        { name: 'Ocean Breeze', image: 'assets/OIP-removebg-preview.png', background: 'linear-gradient(135deg, #67e8f9, #06b6d4)' },
        { name: 'Green tea', image: '/assets/OIP__1_-removebg-preview.png', background: 'linear-gradient(135deg, #e6ee9c, #c0ca33)' },
        { name: 'Green tea', image: '/assets/OIP__1_-removebg-preview.png', background: '#b5dd5c' }
      ]
    },
    'Matcha': {
      themeBg: '#fdfaf8',
      featured: [
        { title: 'Pure Iced Matcha', subtitle: 'Refreshing emerald brew', price: '10.00', image: '/assets/matcha_milk_tea_aesthetic-removebg-preview.png', cardBackground: 'linear-gradient(135deg, #6ee7b7, #059669)' },
        { title: 'Matcha Cloud Latte', subtitle: 'Rich creamy matcha swirl', price: '11.00', image: '/assets/Iced Motcha.png', cardBackground: 'linear-gradient(135deg, #fef3c7, #4ade80)' },
        { title: 'Matcha Boba Tea', subtitle: 'Sweet & chewy delight', price: '10.00', image: '/assets/Motcha.png', cardBackground: 'linear-gradient(135deg, #d9f99d, #84cc16)' }
      ],

      products: [
        { name: 'Matcha Cloud Latte', image: '/assets/Iced Motcha.png', background: 'linear-gradient(135deg, #fef3c7, #4ade80)' },
      ]
    },
    'Coffee': {
      themeBg: '#f8fdf3',
      featured: [
        {
          title: 'Marble Iced Latte',
          subtitle: 'Bold espresso meets creamy milk',
          price: '10.00',
          image: '/assets/coffree-removebg-preview.png',
          cardBackground: 'linear-gradient(135deg, #e7c697, #8b4513)'
        },
        {
          title: 'Thai Iced Milk Tea',
          subtitle: 'Rich, creamy & authentic',
          price: '13.00',
          image: '/assets/iced-latte-coffee-isolated-on-transparent-background-ai-generated-free-png.png',
          cardBackground: 'linear-gradient(135deg, #fed7aa, #f97316)'
        }
      ],
      products: [
        { name: 'Thai Iced Milk Tea', image: '/assets/iced-latte-coffee-isolated-on-transparent-background-ai-generated-free-png.png', background: 'linear-gradient(135deg, #fed7aa, #f97316)' },
        { name: 'Marble Iced Latte', image: '/assets/coffree-removebg-preview.png', background: 'linear-gradient(135deg, #e7c697, #8b4513)' },
        { name: 'Green tea', image: '/assets/OIP__1_-removebg-preview.png', background: '#b5dd5c' }
      ]
    },
    'Tea': {
      themeBg: '#f8fdf3',
      featured: [
        {
          title: 'Green tea',
          subtitle: 'Cool summer event',
          price: '10.00',
          image: '/assets/lemon tea.png',
          cardBackground: 'linear-gradient(135deg,#b5dd5c,#90c03a)'
        },
        {
          title: 'Green tea',
          subtitle: 'Cool summer event',
          price: '36.00',
          image: '/assets/iced_tea-removebg-preview.png',
          cardBackground: 'linear-gradient(135deg,#b5dd5c,#90c03a)'
        }
      ],
      products: [
        { name: '123', image: '/assets/OIP__1_-removebg-preview.png', background: '#b5dd5c' },
        { name: '456', image: '/assets/OIP__1_-removebg-preview.png', background: '#b5dd5c' },
        { name: '789', image: '/assets/OIP__1_-removebg-preview.png', background: '#b5dd5c' }
      ]
    }
  };
  //用来绑定当前显示的数据
  currentData: any;
  constructor() { }

  ngOnInit() {
    this.currentData = this.allDrinkData[this.activeCategory];
  }

  changeCategory(cat: string, direction: string = 'right') {
    this.activeCategory = cat;

    if (this.allDrinkData[cat]) {
      this.currentData = this.allDrinkData[cat];

      this.animationClass = direction === 'left' ? 'spin-in-left' : 'spin-in-right';

      setTimeout(() => {
        this.animationClass = '';
      }, 500);
    }
  }

  touchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  touchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  handleSwipe() {
    const swipeDistance = this.touchStartX - this.touchEndX;
    const threshold = 50;
    const currentIndex = this.categories.indexOf(this.activeCategory);

    if (swipeDistance > threshold) {

      if (currentIndex < this.categories.length - 1) {

        this.changeCategory(this.categories[currentIndex + 1], 'left');
      }
    }
    else if (swipeDistance < -threshold) {
      if (currentIndex > 0) {
        this.changeCategory(this.categories[currentIndex - 1], 'right');
      }
    }
  }





}
