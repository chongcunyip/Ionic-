import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-trackorder',
  templateUrl: './trackorder.page.html',
  styleUrls: ['./trackorder.page.scss'],
  standalone: false
})
export class TrackorderPage implements OnInit {

  map!: L.Map;

  //模拟数据
  orderNumber: string = 'ORD-847291';
  paymentMethod: string = 'Credit Card';

  orderItems = [
    { name: 'Signature Rose Tea (Cold, Normal Sugar)', quantity: 1, price: 18.00 },
    { name: 'Matcha Latte (Hot, Less Sugar)', quantity: 1, price: 16.00 }
  ];

  //存放动态时间4个变量
  timePlaced: string = '';
  timePreparing: string = '';
  timeOnTheWay: string = '';
  timeDelivered: string = '';


  subtotal: number = 34.00;
  deliveryFee: number = 5.00;
  tax: number = 2.04; // 6% 模拟税费
  total: number = 41.04;

  constructor() { }

  ngOnInit() {
    this.calculateDynamicTimes(); //页面加载时计算时间
  }

  calculateDynamicTimes() {
    const now = new Date();; //获取真实时间

    //10分钟前
    const placed = new Date(now.getTime() - 10 * 60000)

    //5分钟钱
    const preparing = new Date(now.getTime() - 5 * 60000);
    //正在派送
    const onTheWay = now;

    //预计到达
    const delivered = new Date(now.getTime() + 15 * 60000);

    //时间格式
    const formatTime = (date: Date) => {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    };

    //计算好变量赋值给变量
    this.timePlaced = formatTime(placed);
    this.timePreparing = formatTime(onTheWay);
    this.timeOnTheWay = formatTime(onTheWay);
    this.timeDelivered = formatTime(delivered);

  }

  ionViewDidEnter() {
    this.initMap();
  }

  initMap() {
    const mapContainer = document.getElementById('track-map');
    if (!mapContainer) {
      return;
    }
    if (this.map) {
      this.map.remove();
    }

    setTimeout(() => {
      const storeLat = 3.135000;
      const storeLng = 101.720000;

      const custLat = 3.129996;
      const custLng = 101.723149;


      const riderLat = 3.132500;
      const riderLng = 101.721500;

      this.map = L.map('track-map').setView([riderLat, riderLng], 15);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(this.map);


      const customIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41]
      });

      L.marker([storeLat, storeLng], { icon: customIcon }).addTo(this.map).bindPopup('Store');
      L.marker([custLat, custLng], { icon: customIcon }).addTo(this.map).bindPopup('You');

      // 画一条绿色的虚线连接店铺和你家
      const routePath = [
        [storeLat, storeLng],
        [riderLat, riderLng],
        [custLat, custLng]
      ] as L.LatLngExpression[];

      L.polyline(routePath, {
        color: '#8cc63f', // 主题绿
        weight: 4,
        dashArray: '10, 10' // 变成虚线
      }).addTo(this.map);

      // 自动调整地图视野，刚好装下店铺和你家的坐标
      this.map.fitBounds([
        [storeLat, storeLng],
        [custLat, custLng]
      ], { padding: [40, 40] });

    }, 100);
  }
}

