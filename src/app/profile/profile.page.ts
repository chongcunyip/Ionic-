import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { WishlistService } from '../services/wishlist';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {
  currentUser: any = null;
  wishlistItems: any[] = [];

  constructor(private router: Router, private alertController: AlertController, private wishlistService: WishlistService) { }

  //默认名字
  userName: string = 'User';
  balance: number = 1053;
  avatarUrl: string = 'https://i.pravatar.cc/150?img=32';
  ngOnInit() {
  }

  ionViewWillEnter() {
    const userString = localStorage.getItem('currentUser');
    if (userString) {
      const user = JSON.parse(userString);
      this.userName = user.name || user.username;
    }
    this.wishlistItems = this.wishlistService.getWishlist();
  }

  removeFromWishlist(product: any) {
    this.wishlistService.toggleWishlist(product);
    // 重新拉取数据，让页面更新
    this.wishlistItems = this.wishlistService.getWishlist();
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Logout',
      message: 'Are you sure you want to log out?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          role: 'confirm',
          handler: () => {
            localStorage.removeItem('currentUser');
            this.router.navigate(['/login'])
          }
        }
      ]
    });
    await alert.present();
  }
}

