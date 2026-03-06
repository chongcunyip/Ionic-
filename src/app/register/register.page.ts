import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { StaticListService } from '../database/static-list';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {

  fullName = '';
  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  showPassword = false;

  constructor(private router: Router, private toastCtrl: ToastController, private dbService: StaticListService) { }

  ngOnInit() {
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async register() {
    if (!this.fullName || !this.username || !this.email || !this.password || !this.confirmPassword) {
      this.showToast('Please fill in all fields.', 'warning');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.showToast('Passwords do not match', 'danger');
      return;
    }

    //用户资料
    const newUser = {
      name: this.fullName,
      username: this.username,
      email: this.email,
      password: this.password
    };

    //去数据库注册
    const isSuccess = this.dbService.registerUser(newUser);

    if (!isSuccess) {
      this.showToast('Account created successfully!', 'success');

      this.router.navigate(['/login']);
    }
    else {
      this.showToast('Username or Email already exists!', 'danger');
    }
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: color,
      position: 'top'
    });
    await toast.present();
  }
}
