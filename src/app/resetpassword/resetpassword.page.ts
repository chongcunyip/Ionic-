import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { StaticListService } from '../database/static-list';

@Component({
  selector: 'app-resetpassword',
  templateUrl: './resetpassword.page.html',
  styleUrls: ['./resetpassword.page.scss'],
  standalone: false
})
export class ResetpasswordPage implements OnInit {

  newPassword = '';
  confirmPassword = '';
  showPassword = false;

  constructor(private router: Router, private toastCtrl: ToastController, private dbService: StaticListService) { }

  ngOnInit() {
  }

  togglePassword() {
    this.showPassword
  }

  async saveNewPassword() {

    if (this.newPassword !== this.confirmPassword) {
      this.showToast('Passwords do not match!', 'danger');
      return;
    }

    if (!this.newPassword || !this.confirmPassword) {
      this.showToast('Passwords do not match!', 'waring');
      return;
    }

    const targetEmail = localStorage.getItem('resettingEmail');

    if (!targetEmail) {
      this.showToast('Session expired.Please try again.', 'danger');
      this.router.navigate(['/forgotpassword']);
      return;
    }

    const success = this.dbService.updatePasswordByEmail(targetEmail, this.newPassword);

    if (success) {
      this.showToast('Password changed successfully!', 'success');

      localStorage.removeItem('resettingEmail');

      this.router.navigate(['/login']);
    }
    else {
      this.showToast('Failed to update password.', 'danger');
    }
  }

  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: 'top'
    });
    await toast.present();
  }
}
