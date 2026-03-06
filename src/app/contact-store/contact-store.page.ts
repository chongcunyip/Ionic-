import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-contact-store',
  templateUrl: './contact-store.page.html',
  styleUrls: ['./contact-store.page.scss'],
  standalone: false
})
export class ContactStorePage implements OnInit {

  userName: string = '';
  userEmail: string = '';
  message: string = '';

  constructor(private alertController: AlertController) { }



  ngOnInit() {
  }

  async sendMessage() {
    if (!this.userName.trim() || !this.userEmail.trim() || !this.message.trim()) {
      const alert = await this.alertController.create({
        header: 'Missing Info',
        message: 'Please fill in all fields before sending your message.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }


    const successAlert = await this.alertController.create({
      header: 'Message Sent!',
      message: 'We have received your message and will get back to you soon.',
      buttons: ['OK']
    });
    await successAlert.present();


    this.userName = '';
    this.userEmail = '';
    this.message = '';
  }

}
