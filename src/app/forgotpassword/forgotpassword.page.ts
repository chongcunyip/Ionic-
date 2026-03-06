import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { StaticListService } from '../database/static-list';

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.page.html',
  styleUrls: ['./forgotpassword.page.scss'],
  standalone: false
})
export class ForgotpasswordPage implements OnInit {

  email: string = '';//假数据

  constructor(private router: Router, private toastCtrl: ToastController, private dbService: StaticListService) { }

  ngOnInit() {
  }

  async resetPassword() {
    if (this.email.trim() === '') {
      this.showToast('Please enter your username.', 'warning');
      return;
    }

    const emailExists = this.dbService.checkEmailExists(this.email.trim());

    if (!emailExists) {
      this.showToast('Username not found in our system!', 'danger');
      return;
    }

    localStorage.setItem('resettingEmail', this.email.trim());

    this.showToast('Verification successful! Proceeding to reset...', 'success');

    this.router.navigate(['/resetpassword']);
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

