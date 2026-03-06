import { Component, OnInit } from '@angular/core';

import * as L from 'leaflet'; //引入leaflet

import { AlertButton, AlertController, LoadingController } from '@ionic/angular'; //弹窗

import { CartServices } from '../services/cart';
import { tick } from '@angular/core/testing';
import { Stripe } from '../stripe';

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: false
})
export class PaymentPage implements OnInit {

  currentStep: number = 1; //上方的进度条变量

  currentAddress: string = 'Locating and retrieving address...'; //地址的变量

  deliveryType: 'delivery' | 'pickup' = 'delivery';

  selectedPaymentMethod: string = 'credit_card';

  map!: L.Map; //地图变量

  //默认坐标 
  currentLat: number = 3.1299967272060356;
  currentLng: number = 101.72314975407362;

  //购物车原本的价格
  orderTotal: number = 0; //打折后的最终需要支付的金额

  finalTotal: number = 0; //扣除的折扣金额
  discountAmount: number = 0;
  selectedVoucher: any = null; //当前选中的优惠券 
  isVoucherModalOpen: boolean = false; //弹窗

  // 模拟的 3 张优惠券数据 (50%, 20%, 10%)
  availableVouchers = [
    { id: 1, title: '50% OFF Special', description: 'Half price for premium users', discount: 0.5, color: '#ff3b30' },
    { id: 2, title: '20% OFF Weekend', description: 'Enjoy your weekend treats', discount: 0.2, color: '#ff9500' },
    { id: 3, title: '10% OFF New User', description: 'Welcome to our store!', discount: 0.1, color: '#8cc63f' }
  ];

  orderNumber: string = '';

  //储存输入框的数据
  receiverName: string = '';
  phoneNumber: string = '';
  deliveryNote: string = '';
  pickupTime: string = '';
  vehiclePlate: string = '';

  constructor(private alertController: AlertController, private cartService: CartServices, private loadingCtrl: LoadingController, private stripe: Stripe, private route: ActivatedRoute) { }

  async Paynow() {

    const alert = await this.alertController.create({
      header: 'Confirm Payment',
      subHeader: 'Double check your order',
      message: `You are about to pay $${this.finalTotal.toFixed(2)}.Are you sure?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Comfirm & Pay',
          handler: () => {
            this.executeStripePayment();
          }
        }
      ]
    });
    await alert.present();
  }

  async executeStripePayment() {
    try {
      const stripeAmount = this.finalTotal;

      localStorage.setItem('tempOrderTotal', this.orderTotal.toString());
      localStorage.setItem('tempFinalTotal', this.finalTotal.toString());
      localStorage.setItem('tempOrderNumber', this.orderNumber);

      await this.stripe.CheckOut(stripeAmount);

    }

    catch (error) {
      console.error('Stripe Payment Error:', error);
      this.presentErrorAlert('Payment failed or was cencelled. Please try again.');
    }
  }
  ngOnInit() {
  }

  ionViewWillEnter() {

    this.route.queryParams.subscribe(params => {

      if (params['status'] === 'success') {

        this.currentStep = 3;

        // 从本地缓存把刚才的金额和单号拿出来显示
        this.orderTotal = parseFloat(localStorage.getItem('tempOrderTotal') || '0');
        this.finalTotal = parseFloat(localStorage.getItem('tempFinalTotal') || '0');
        this.orderNumber = localStorage.getItem('tempOrderNumber') || 'ORD-SUCCESS';


        this.processPaymentSuccess();

      } else {

        this.currentStep = 1;
        this.selectedPaymentMethod = 'credit_card';
        this.deliveryType = 'delivery';

        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let randomLetters = '';
        for (let i = 0; i < 3; i++) {
          randomLetters += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        }
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        this.orderNumber = randomLetters + '-' + randomNum;

        this.orderTotal = this.cartService.getTotalPrice();
        this.selectedVoucher = null;
        this.discountAmount = 0;
        this.finalTotal = this.orderTotal;
      }
    });
  }

  ionViewDidEnter() {

    this.getcurrentLocation();

  }

  getcurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          this.currentLat = position.coords.latitude;
          this.currentLng = position.coords.longitude;

          await this.getAddressFromCoords(this.currentLat, this.currentLng);

          this.initMap(this.currentLat, this.currentLng);
        },
        (error) => {
          console.error('Geolocation failed', error);
          this.currentAddress = 'Failed to get location.Using default address.';
          //定位失败时候，使用默认坐标
          this.initMap(this.currentLat, this.currentLng);
        },
        { enableHighAccuracy: true }
      );
    }
    else {
      this.currentAddress = 'Geolocation is not supported by your browser.';
      this.initMap(this.currentLat, this.currentLng);
    }
  }

  async getAddressFromCoords(lat: number, lng: number) {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
      const data = await response.json();

      if (data && data.display_name) {
        this.currentAddress = data.display_name;
      } else {
        this.currentAddress = 'Unable to resolve current address.';
      }
    } catch (error) {
      console.error('Failed to get address', error);
      this.currentAddress = 'Network request failed,cannot get address.';
    }
  }

  //编辑地址
  async editAddress() {
    const alert = await this.alertController.create({
      header: 'Edit Address',
      message: 'Please add your unit number or specific details.',
      inputs: [
        {
          name: 'newAddress',
          type: 'textarea',
          value: this.currentAddress,//默认显示当前定位到的地址
          placeholder: 'Enter your full delivery address'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Save',
          handler: (data) => {
            if (data.newAddress && data.newAddress.trim() !== '') {
              this.currentAddress = data.newAddress;
            }
          }
        }
      ]
    });

    await alert.present();
  }

  //错误弹窗警告
  async presentErrorAlert(message: string) {
    const alert = await this.alertController.create({
      header: 'Missing Information',
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }

  //初始化地图，接受动态纬度
  initMap(lat: number, lng: number) {
    if (this.map) {
      this.map.remove();
    }

    this.map = L.map('map').setView([lat, lng], 16);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(this.map);

    const customIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34]
    });

    L.marker([lat, lng], { icon: customIcon }).addTo(this.map)
      .bindPopup('<b>Delivery Location</b><br>Your order is going here.')
      .openPopup();
  }

  nextStep() {
    if (this.currentStep === 1) {

      if (!this.receiverName.trim() || !this.phoneNumber.trim()) {
        this.presentErrorAlert('Please fill in your Name and Phone Number.');
        return;
      }

      if (this.deliveryType === 'delivery' && !this.phoneNumber.trim()) {
        this.presentErrorAlert('Please add a note to the rider.');
        return;
      }
      else if (this.deliveryType === 'pickup' && (!this.pickupTime.trim() || !this.vehiclePlate.trim())) {
        this.presentErrorAlert('Please fill in your pickup time and vehicle plate.');
        return;
      }

      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }

    if (this.currentStep === 1) {
      setTimeout(() => {
        this.initMap(this.currentLat, this.currentLng);
      }, 150);
    }
  }


  processPaymentSuccess() {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' +
      now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    const savedCartString = localStorage.getItem('tempCartItems');
    const cartItems = savedCartString ? JSON.parse(savedCartString) : [];
    let itemsString = cartItems.map((item: any) => `${item.name} (x${item.quantity})`).join(',');

    const newOrder = {
      id: this.orderNumber,
      date: formattedDate,
      items: itemsString || 'Online Order',
      total: this.finalTotal,
      status: 'On the Way',
      statusColor: 'primary',
      originalItems: cartItems
    };

    this.cartService.addOrder(newOrder);
    this.cartService.clearCart();


    localStorage.removeItem('tempOrderTotal');
    localStorage.removeItem('tempFinalTotal');
    localStorage.removeItem('tempOrderNumber');
    localStorage.removeItem('tempCartItems');
  }


  //打开优惠券弹窗
  openVoucherModal() {
    this.isVoucherModalOpen = true;
  }

  //关闭优惠券弹窗
  closeVoucherModal() {
    this.isVoucherModalOpen = false;
  }


  applyVoucher(voucher: any) {
    this.selectedVoucher = voucher;

    //折扣多少钱 (总价 * 折扣率)
    this.discountAmount = this.orderTotal * voucher.discount;

    //最终价钱
    this.finalTotal = this.orderTotal - this.discountAmount;
    //选择完后自动关闭窗口
    this.closeVoucherModal();
  }
}

