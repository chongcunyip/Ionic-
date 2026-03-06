import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController, ToastController } from '@ionic/angular';
import { CartServices } from '../services/cart';
import { WishlistService } from '../services/wishlist';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.page.html',
  styleUrls: ['./productdetails.page.scss'],
  standalone: false
})
export class ProductdetailsPage implements OnInit {

  product: any = {};//接受数据

  //默认数量
  quantity: number = 1;

  //增加数量
  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }


  //计算总价格
  displayPrice: number = 0;

  //心愿单状态
  isFavorite: boolean = false;


  noteText: string = ''; //保存的备注

  options = [
    { icon: 'pint-outline', label: '500ml', isSelected: false },
    { icon: 'snow-outline', label: 'less ice', isSelected: false },
    { icon: 'color-wand-outline', label: 'Sugar', isSelected: false }
  ];

  toggleOption(opt: any) {
    opt.isSelected = !opt.isSelected;
  }

  constructor(private navCtrl: NavController, private router: Router, private cartService: CartServices, private toastCtrl: ToastController, private wishlistService: WishlistService) {
    const navigation = this.router.getCurrentNavigation();

    if (navigation && navigation.extras && navigation.extras.state) {
      this.product = navigation.extras.state['product'];
    }
    this.isFavorite = this.wishlistService.isInWishlist(this.product.id);

  }

  ngOnInit() {
    this.animatePrice();
  }

  public get alertInputs() {
    return [
      {
        name: 'remarkInput',
        type: 'textarea' as any,
        placeholder: 'E.g., less sugar, more ice...',
        value: this.noteText,
      }
    ];
  }


  public alertButtons = [
    {
      text: 'Cancel',
      role: 'cancel'
    },
    {
      text: 'Confirm',
      role: 'confirm',
      handler: (alertData: any) => {
        this.noteText = alertData.remarkInput;
      }
    }
  ];

  animatePrice() {
    const targetPrice = this.product.price || 0;
    const duration = 800;
    const steps = 20;
    const stepValue = targetPrice / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      this.displayPrice = Math.round(currentStep * stepValue);

      if (currentStep >= steps) {
        this.displayPrice = targetPrice;
        clearInterval(interval);
      }
    }, duration / steps);
  }

  async toggleFavorite() {
    // 真正地把商品存进或移出心愿单
    this.wishlistService.toggleWishlist(this.product);

    // 更新当前页面的爱心显示状态
    this.isFavorite = this.wishlistService.isInWishlist(this.product.id);

    const toast = await this.toastCtrl.create({
      message: this.isFavorite ? 'Added to Wishlist ❤️' : 'Removed from Wishlist',
      duration: 1500,
      position: 'top',
      color: this.isFavorite ? 'danger' : 'dark'
    });
    toast.present();
  }




  goBack() {
    this.navCtrl.back();
  }

  async addToCart() {
    this.product.remarkInput = this.noteText;

    this.product.quantity = this.quantity;

    this.product.selectedOptions = this.options.filter(opt => opt.isSelected).map(opt => ({
      icon: opt.icon, label: opt.label
    }));

    this.cartService.addProduct(this.product);

    const toast = await this.toastCtrl.create({
      message: `Added ${this.quantity} cart successfully`,
      duration: 1500,
      position: 'top',
      color: 'success',
      icon: 'checkmark-circle'
    });
    toast.present();
  }

}

