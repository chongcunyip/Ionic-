import { Component, OnInit } from '@angular/core'
import { CartServices } from '../services/cart';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  standalone: false
})
export class OrderPage implements OnInit {

  selectedTab: string = 'active';

  activesOrders: any[] = [];
  pastOrders: any[] = [];

  //小窗弹窗开关
  isReceiptModalOpen = false;
  selectedReceipt: any = null;

  constructor(private cartService: CartServices, private router: Router, private toastCtrl: ToastController) { }

  ngOnInit() {
  }

  //每次进入Order页面,去Service 拿最新的订单
  ionViewWillEnter() {
    const realOrders = this.cartService.getOrders();

    this.activesOrders = realOrders;
    this.pastOrders = realOrders;
  }

  segmentChanged(event: any) {
    this.selectedTab = event.detail.value
  }


  openReceipt(order: any) {
    this.selectedReceipt = order;
    this.isReceiptModalOpen = true;
  }

  closeReceipt(isOpen: boolean) {
    this.isReceiptModalOpen = isOpen;
  }

  async reorder(order: any) {
    //如果没有商品就不执行
    if (!order.originalItems || order.originalItems.length === 0) return;

    //把旧订单所有商品，加入到像现在的购物车
    for (let item of order.originalItems) {
      this.cartService.addProduct(item);
    }

    //通知加入购物车
    const toast = await this.toastCtrl.create({
      message: 'Items added to cart successfully!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'cart-outline'
    });
    await toast.present();

    //跳转页面
    this.router.navigate(['/tabs/cart']);
  }
}
